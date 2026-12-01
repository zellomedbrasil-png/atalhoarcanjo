// Testes automatizados do motor Atalhos Arcanjo:
// 1. Campos interativos, toggles, datas em português, repetições, importação e posição do cursor
// 2. Recursos Pro 100% liberados: condicionais {if/elseif/else}, fórmulas matemáticas, {site}, {key} e {wait}
// 3. Calculadoras médicas integradas: IMC (adulto e idoso), Cockcroft-Gault (ClCr), FIB-4 e MELD-Na
// 4. Validação integral de todos os atalhos médicos de src/medical-starters.js

import { readFileSync } from "node:fs";
import vm from "node:vm";

const ctxGlobal = { console };
vm.createContext(ctxGlobal);
vm.runInContext(readFileSync("src/template.js", "utf8"), ctxGlobal, { filename: "src/template.js" });
vm.runInContext(readFileSync("src/medical-starters.js", "utf8"), ctxGlobal, { filename: "src/medical-starters.js" });

const T = ctxGlobal.TFTemplate;
const STARTERS = ctxGlobal.MEDICAL_STARTERS;

let failed = 0, n = 0;
const check = (name, got, want) => {
  n++;
  const ok = typeof want === "function" ? want(got) : JSON.stringify(got) === JSON.stringify(want);
  if (!ok) failed++;
  console.log(`${String(n).padStart(2)}. ${ok ? "✔" : "✘ FALHOU"} ${name}${ok ? "" : `\n     obtido:   ${JSON.stringify(got)}\n     esperado: ${typeof want === "function" ? want.toString() : JSON.stringify(want)}`}`);
};
const run = (src, values = {}, ctx = {}, resolve) => T.render(T.parse(src, resolve), values, ctx);

// 1. Recursos Básicos e Datas em Português
check("caixa de texto", run("Olá, {formtext: name=Nome}!", { Nome: "Dr. Arcanjo" }), "Olá, Dr. Arcanjo!");
check("repetição de campo", run("{formtext: name=Primeiro nome}, confirmado {=Primeiro nome}", { "Primeiro nome": "Maria" }), "Maria, confirmado Maria");
check("opções de menu dropdown", T.fields(T.parse("{formmenu: name=Dose; default=20mg; 40mg; 80mg}"))[0].options, ["20mg", "40mg", "80mg"]);
check("toggle desmarcado", run("A{formtoggle: name=Obs; default=no} B{endformtoggle}.", { Obs: false }), "A.");
check("toggle marcado", run("A{formtoggle: name=Obs} B{endformtoggle}.", { Obs: true }), "A B.");
check("bloco note não é digitado no texto final", run("A{note}{formmenu: name=Escolha; default=1; 2} oculto{endnote}B", { Escolha: "1" }), "AB");
check("campos dentro de note ainda são solicitados", T.fields(T.parse("{note}{formmenu: name=Escolha; default=1; 2}{endnote}")).map((f) => f.name), ["Escolha"]);
check("data padrão brasileiro e deslocamento", run("{time: DD/MM/YYYY; shift=+1D}", {}, { now: new Date(2026, 9, 31, 12) }), "01/11/2026");
check("data por extenso em português", run("{time: D [de] MMMM [de] YYYY}", {}, { now: new Date(2026, 10, 17, 12) }), "17 de novembro de 2026");
check("seletor de data no primeiro dia do mês (1º)", run("{formdate: name=Retorno; format=Do [de] MMMM}", { Retorno: "2026-12-01" }), "1º de dezembro");
check("importação de outro atalho", run("Início {import: /assinatura} Fim", {}, {}, (s) => (s === "/assinatura" ? "CRM 12345" : null)), "Início CRM 12345 Fim");
check("marcação de cursor {cursor}", T.splitCaret(run("ab{cursor}cd")), { text: "abcd", back: 2 });
check("chaves escapadas", run("\\{texto literal\\}"), "{texto literal}");

// 2. Recursos Pro 100% Desbloqueados
check("proParts retorna sempre vazio (100% liberado, sem bloqueios)", T.proParts(T.parse("{if: 1}x{endif}{=1+1}{site: url}{key: tab}")), []);
check("fórmula matemática com fixed()", run("{formtext: name=Qty; default=3} x 2.50 = {=fixed(Qty * 2.5, 2)}", { Qty: "3" }), "3 x 2.50 = 7.50");
check("condicional {if} / {elseif} / {else} liberada", [
  run("{formmenu: name=Size; default=S; M; L}{if: Size = 'L'} grande{elseif: Size = 'M'} médio{else} pequeno{endif}", { Size: "L" }),
  run("{formmenu: name=Size; default=S; M; L}{if: Size = 'L'} grande{elseif: Size = 'M'} médio{else} pequeno{endif}", { Size: "M" }),
  run("{formmenu: name=Size; default=S; M; L}{if: Size = 'L'} grande{elseif: Size = 'M'} médio{else} pequeno{endif}", { Size: "S" }),
], ["L grande", "M médio", "S pequeno"]);
check("captura de dados da página {site}", run("Página: {site: title} ({site: selection})", {}, { siteTitle: "Prontuário Eletrônico", siteSelection: "Paciente estável" }), "Página: Prontuário Eletrônico (Paciente estável)");
check("passos de teclado {key: tab} e {wait}", (() => {
  const ctx = {};
  const out = run("Campo1{key: tab}Campo2{wait: 0.5}{key: enter}", {}, ctx);
  return { parts: out.split(T.ACTION), actions: ctx.actions };
})(), {
  parts: ["Campo1", "Campo2", "", ""],
  actions: [{ type: "key", key: "tab" }, { type: "wait", seconds: 0.5 }, { type: "key", key: "enter" }],
});

// 3. Calculadoras Médicas Nativas (IMC Adulto/Idoso, Cockcroft-Gault, FIB-4, MELD-Na)
check("calculadora de IMC (altura em metros e em cm)", [
  run("{=imc(72, 1.70)}"),
  run("{=imc(72, 170)}"),
], ["24.9", "24.9"]);
check("classificação de IMC diferenciada Adulto vs Idoso (Geriatria)", [
  run("{=classImc(62, 1.70, 35)}"), // IMC 21.5 em adulto -> Eutrofia
  run("{=classImc(62, 1.70, 75)}"), // IMC 21.5 em idoso >= 60a -> Baixo peso para idoso (<= 22)
], ["Eutrofia (18,5 a 24,9 kg/m²)", "Baixo peso para idoso (≤ 22 kg/m²)"]);
check("calculadora de Clearance de Creatinina (Cockcroft-Gault Masc vs Fem)", [
  run("{=cockcroft(78, 64, 1.1, 'Masculino')}"),
  run("{=cockcroft(78, 64, 1.1, 'Feminino')}"),
], ["50.1", "42.6"]);
check("calculadora de índice FIB-4 (Gastroenterologia/Hepatologia)", [
  run("{=fib4(54, 32, 40, 210)}"),
  run("{=fib4(54, 32, 40, 210000)}"), // aceita plaquetas em mil/mm³ ou absolutas
], ["1.30", "1.30"]);
check("calculadora de MELD-Na (Hepatologia)", run("{=meld(2.0, 1.5, 1.2, 134)}"), "17");

// 4. Validação de Todos os Atalhos do Pacote Médico (src/medical-starters.js)
check("pacote médico possui pelo menos 25 atalhos estruturados", STARTERS.length >= 25, true);

let starterErrors = [];
for (const s of STARTERS) {
  try {
    const resolve = (sc) => STARTERS.find((x) => x.shortcut === sc.trim())?.text ?? "";
    const tree = T.parse(s.text, resolve);
    const flds = T.fields(tree);
    const defaults = {};
    for (const f of flds) defaults[f.name] = f.default;
    const rendered = T.render(tree, defaults, { now: new Date(2026, 10, 17, 12) });
    if (rendered.includes("[Typefill Pro]")) {
      starterErrors.push(`${s.shortcut}: contém bloqueio [Typefill Pro]`);
    }
    if (!rendered.trim()) {
      starterErrors.push(`${s.shortcut}: renderizou vazio`);
    }
  } catch (err) {
    starterErrors.push(`${s.shortcut}: erro ${err.message}`);
  }
}
check("todos os atalhos médicos renderizam sem erros e sem travas Pro", starterErrors, []);

// 5. Biblioteca de Gastro (pedidos de exames e tratamentos)
const byKey = (sc) => STARTERS.find((x) => x.shortcut === sc);
const resolveStarter = (sc) => byKey(sc.trim())?.text ?? "";
const renderStarter = (sc, values = {}) => {
  const tree = T.parse(byKey(sc).text, resolveStarter);
  const vals = {};
  for (const f of T.fields(tree)) vals[f.name] = f.default;
  return T.render(tree, { ...vals, ...values }, { now: new Date(2026, 11, 1, 12) });
};
const shortcuts = STARTERS.map((s) => s.shortcut);
check("nenhum atalho duplicado na biblioteca", shortcuts.filter((s, i) => shortcuts.indexOf(s) !== i), []);
check("30 pedidos de exames de gastro", STARTERS.filter((s) => s.folder.startsWith("02.1.")).length, 30);
check("nenhum atalho deixa marcação {…} sem processar", STARTERS.filter((s) => /[{}]/.test(renderStarter(s.shortcut))).map((s) => s.shortcut), []);
check("tratamento sai sem resumo por padrão (receita limpa)", renderStarter("/sibo").startsWith("Uso oral\n\n1. Rifaximina 550 mg"), true);
check("resumo clínico entra quando marcado", renderStarter("/sibo", { "Incluir resumo clínico (prontuário)": true }).startsWith("RESUMO: Supercrescimento"), true);
check("escolha da janela não vaza para a receita (/sibo.alt)", renderStarter("/sibo.alt").startsWith("Uso oral\n\n1. Amoxicilina 875 mg"), true);
check("/sibo.alt com metronidazol", renderStarter("/sibo.alt", { "Antibiótico": "Metronidazol" }).includes("1. Metronidazol 250 mg"), true);
check("/siid.2 adulto usa amitriptilina", renderStarter("/siid.2").includes("amitriptilina 25 mg"), true);
const NORTRIP = { "Trocar amitriptilina por nortriptilina (paciente idoso)": true };
check("/siid.2 não troca sozinho pela idade do painel (gastro ≠ geriatria)", renderStarter("/siid.2", { Idade: "72" }).includes("amitriptilina 25 mg"), true);
check("/siid.2 troca para nortriptilina só quando o médico marca", renderStarter("/siid.2", NORTRIP).includes("nortriptilina 10 mg") && !renderStarter("/siid.2", NORTRIP).includes("amitriptilina"), true);
check("/siic.2 usa prucaloprida 2 mg por padrão", renderStarter("/siic.2", { Idade: "70" }).includes("prucaloprida 2 mg"), true);
check("/siic.2 usa 1 mg quando o médico marca", renderStarter("/siic.2", { "Prucaloprida 1 mg (acima de 65 anos ou TFG < 30)": true }).includes("prucaloprida 1 mg"), true);
check("exames, tratamentos e orientações de gastro não dependem da idade do painel", STARTERS.filter((s) => /^02.[123]./.test(s.folder) && /name=Idade/.test(s.text)).map((s) => s.shortcut), []);
check("/hp.tripla otimizada soma bismuto e renumera", renderStarter("/hp.tripla", { "Somar bismuto (versão otimizada)": true }).includes("4. Subcitrato de bismuto") && renderStarter("/hp.tripla", { "Somar bismuto (versão otimizada)": true }).includes("5. Probiótico"), true);
check("/hpylori (menu) traz a quádrupla por padrão", renderStarter("/hpylori").includes("Cloridrato de tetraciclina 500 mg"), true);
check("/sii (menu) com constipação traz /siic", renderStarter("/sii", { "Subtipo SII": "SII com constipação (SII-C)" }).includes("Psyllium"), true);
check("/colono.ex insere a hipótese escolhida", renderStarter("/colono.ex", { "Hipótese diagnóstica": "sangramento retal (K62.5)" }).includes("Hipótese diagnóstica: sangramento retal (K62.5)"), true);

// 6. Atualização automática da biblioteca (sem perder edições do médico)
const LIB = ctxGlobal.ARCANJO_LIBRARY;
const v2 = JSON.parse(readFileSync("test/library-v2.json", "utf8")).map((s, i) => ({ id: `s${i}`, ...s, created: 1794901411800, edited: 1794901411800 }));
const edited = v2.map((s) => (s.shortcut === "/sii" ? { ...s, text: s.text + "\nMinha observação pessoal" } : s));
const up = LIB.upgrade(edited, { "sc:/fodmap": 1794901411900 }, { now: 1800000000000 });
const after = (sc) => up.snippets.find((s) => s.shortcut === sc);
check("atualização revisa /drge nunca editado", up.updated.includes("/drge") && after("/drge").text.includes("Dexlansoprazol 30 mg"), true);
check("atualização mantém /sii editado pelo médico", up.kept.includes("/sii") && after("/sii").text.includes("Minha observação pessoal"), true);
check("atualização move preparos para Orientações ao Paciente", after("/prep-eda").folder, "02.3. Gastro · Orientações ao Paciente");
check("atualização não traz de volta atalho excluído (/fodmap)", !!after("/fodmap"), false);
check("atualização adiciona os novos (ex.: /sibo.ex, /hp.quad)", !!after("/sibo.ex") && !!after("/hp.quad"), true);
check("atualização mantém o id original", after("/drge").id, edited.find((s) => s.shortcut === "/drge").id);
check("atualização é idempotente", LIB.upgrade(up.snippets, {}, { now: 1800000000001 }).updated.length, 0);
check("atualização move /quedas e /delirium para Orientações de Geriatria", [after("/quedas").folder, after("/delirium").folder], ["03.3. Geriatria · Orientações ao Paciente e Cuidador", "03.3. Geriatria · Orientações ao Paciente e Cuidador"]);

// 7. Geriatria (mesma organização da gastro, em pastas próprias)
const inFolder = (re) => STARTERS.filter((s) => re.test(s.folder));
check("geriatria tem escalas, exames, tratamentos e orientações próprios", [inFolder(/^03\. /).length >= 8, inFolder(/^03\.1\./).length, inFolder(/^03\.2\./).length >= 8, inFolder(/^03\.3\./).length >= 5], [true, 11, true, true]);
check("atalhos de geriatria não caem em pastas de gastro e vice-versa", STARTERS.filter((s) => (/^02/.test(s.folder) && /idoso|geri/i.test(s.label)) || (/^03/.test(s.folder) && /gastro/i.test(s.folder))).map((s) => s.shortcut), []);
const MEEM = "Pontuação MEEM (0 a 30)";
check("/meem analfabeto com 18 pontos: rastreio positivo", renderStarter("/meem", { [MEEM]: "18" }).includes("rastreio positivo"), true);
check("/meem 9 a 11 anos com 29 pontos: compatível", renderStarter("/meem", { [MEEM]: "29", Escolaridade: "9 a 11 anos (referência 28)" }).includes("compatível com a escolaridade"), true);
check("/meem sem pontuação não conclui nada", renderStarter("/meem").includes("preencher a pontuação"), true);
check("/gds15 com 7 pontos: depressão leve a moderada", renderStarter("/gds15", { "Pontuação GDS-15 (0 a 15)": "7" }).includes("leve a moderada"), true);
check("/katz conta atividades independentes", renderStarter("/katz", { Banho: "Dependente", Continência: "Dependente" }).includes("independente em 4 de 6 atividades — dependência parcial"), true);
check("/sarcf soma e sugere sarcopenia com ≥ 4", renderStarter("/sarcf", { "Força (0 nenhuma, 1 alguma, 2 muita ou incapaz)": "2", "Escadas (0 nenhuma, 1 alguma, 2 muita ou incapaz)": "2" }).includes("4 / 10 — sugestivo de sarcopenia"), true);
check("/man padrão soma 14 (normal)", renderStarter("/man").includes("14 / 14 — estado nutricional normal"), true);
check("/cam positivo com 1 + 2 + 4", renderStarter("/cam", { "Critério 1 (início agudo e flutuante)": "Presente", "Critério 2 (desatenção)": "Presente", "Critério 4 (nível de consciência alterado)": "Presente" }).includes("CAM POSITIVO"), true);
check("/cam negativo sem desatenção", renderStarter("/cam", { "Critério 1 (início agudo e flutuante)": "Presente", "Critério 4 (nível de consciência alterado)": "Presente" }).includes("CAM negativo"), true);
check("/vitd ataque + manutenção por padrão", renderStarter("/vitd").includes("50.000 UI") && renderStarter("/vitd").includes("7.000 UI"), true);
check("/demencia com memantina traz titulação", renderStarter("/demencia", { Medicamento: "Memantina" }).includes("Semana 1: 1/2 comprimido"), true);
// 8. Clínica médica (mesma organização, em pastas próprias)
check("clínica médica tem escalas, exames, tratamentos e orientações próprios", [inFolder(/^01\. /).length >= 10, inFolder(/^01\.1\./).length, inFolder(/^01\.2\./).length, inFolder(/^01\.3\./).length >= 5], [true, 12, 12, true]);
check("atalhos de clínica médica não falam de idoso no nome nem vão para gastro/geriatria", STARTERS.filter((s) => /^01/.test(s.folder) && /idoso|geri|gastro/i.test(s.label + s.folder)).map((s) => s.shortcut), []);
check("/checkup foi para Pedidos de Exames da clínica", byKey("/checkup").folder, "01.1. Clínica Médica · Pedidos de Exames");
check("/ckdepi mulher 72 anos, creatinina 1,1: TFG 53 (G3a)", renderStarter("/ckdepi", { Idade: "72", Sexo: "Feminino", Creatinina: "1.1" }).includes("TFG estimada: 53 mL/min/1,73 m² — G3a"), true);
check("/ckdepi homem 50 anos, creatinina 1,0: TFG 92 (G1)", renderStarter("/ckdepi", { Idade: "50", Sexo: "Masculino", Creatinina: "1.0" }).includes("TFG estimada: 92 mL/min/1,73 m² — G1"), true);
check("/ckdepi sem dados não calcula", renderStarter("/ckdepi").includes("preencher idade e creatinina"), true);
check("/phq9 com 16 pontos e item 9 positivo: alerta de suicídio", (() => { const t = renderStarter("/phq9", { "Pontuação PHQ-9 (0 a 27)": "16", "Item 9": "Positivo" }); return t.includes("moderadamente grave") && t.includes("ITEM 9 POSITIVO"); })(), true);
check("/gad7 com 11 pontos: moderada", renderStarter("/gad7", { "Pontuação GAD-7 (0 a 21)": "11" }).includes("ansiedade moderada"), true);
check("/curb65 com 3 critérios: internação", renderStarter("/curb65", { "Confusão mental": "Sim", "FR 30 ou mais": "Sim", "Idade 65 ou mais": "Sim" }).includes("3 / 5 — pneumonia grave"), true);
check("/cha2ds2va HAS + diabetes = 2: anticoagular", renderStarter("/cha2ds2va", { "H Hipertensão (1 ponto)": "1", "D Diabetes (1 ponto)": "1" }).includes("2 — anticoagulação oral recomendada"), true);
check("/hasbled 3 pontos: alto risco", renderStarter("/hasbled", { "A Renal": "1", "E Idade acima de 65": "1", "D Medicamentos": "1" }).includes("3 — alto risco de sangramento"), true);
check("/has padrão: losartana + anlodipino", (() => { const t = renderStarter("/has"); return t.includes("1. Losartana potássica 50 mg") && t.includes("2. Besilato de anlodipino 5 mg"); })(), true);
check("/has com enalapril", renderStarter("/has", { "Anti-hipertensivo": "Enalapril 10 mg" }).includes("Maleato de enalapril 10 mg"), true);
check("/dm2 com iSGLT2 marcado inclui dapagliflozina", renderStarter("/dm2", { "Associar iSGLT2 (dapagliflozina)": true }).includes("2. Dapagliflozina 10 mg"), true);
check("/dislipidemia atorvastatina 40", renderStarter("/dislipidemia", { Estatina: "Atorvastatina 40 mg" }).includes("Atorvastatina cálcica 40 mg"), true);
check("/hipotireoidismo escreve a dose escolhida", renderStarter("/hipotireoidismo", { "Dose de levotiroxina": "88 mcg" }).includes("Levotiroxina sódica 88 mcg"), true);
check("/faringite com penicilina benzatina é intramuscular", renderStarter("/faringite", { Antibiótico: "Penicilina benzatina 1.200.000 UI dose única" }).startsWith("Uso intramuscular"), true);

check("/desmame.bzd usa o remédio informado", renderStarter("/desmame.bzd", { "Benzodiazepínico em uso": "Alprazolam 1 mg" }).startsWith("DESMAME DE Alprazolam 1 mg"), true);

console.log(failed ? `\n✘ ${failed} teste(s) falharam` : `\n✔ Todos os ${n} testes passaram com sucesso!`);
process.exit(failed ? 1 : 0);
