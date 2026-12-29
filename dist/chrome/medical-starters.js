// Biblioteca Médica e Profissional Inicial do Atalhos Arcanjo
// Pensada para Gastroenterologia, Clínica Médica, Geriatria, Consultório de Alto Fluxo e Uso Geral.
// Todos os atalhos são 100% editáveis pelo médico na tela do aplicativo.

(function (root) {
  "use strict";

  const CM = "01. Clínica Médica & Alto Fluxo";
  const CEX = "01.1. Clínica Médica · Pedidos de Exames";
  const CRX = "01.2. Clínica Médica · Tratamentos";
  const CPT = "01.3. Clínica Médica · Orientações ao Paciente";
  const EX = "02.1. Gastro · Pedidos de Exames";
  const RX = "02.2. Gastro · Tratamentos";
  const PT = "02.3. Gastro · Orientações ao Paciente";
  const GAV = "03. Geriatria";
  const GEX = "03.1. Geriatria · Pedidos de Exames";
  const GRX = "03.2. Geriatria · Tratamentos";
  const GPT = "03.3. Geriatria · Orientações ao Paciente e Cuidador";

  // Pedido de exames: texto puro, entra na hora (sem janela) — ideal para alto fluxo.
  const exame = (shortcut, label, text, folder = EX) => ({ shortcut, label, folder, text });
  const exameGer = (shortcut, label, text) => exame(shortcut, label, text, GEX);

  // Tratamento: abre uma janela rápida (Enter insere). O resumo clínico só entra no texto se for marcado,
  // assim a receita sai limpa e o prontuário/teleconsulta pode levar o resumo quando quiser.
  const tratamento = (shortcut, label, resumo, prescricao, folder = RX) => ({
    shortcut,
    label,
    folder,
    text: `{formtoggle: name=Incluir resumo clínico (prontuário); default=no}RESUMO: ${resumo}

{endformtoggle}${prescricao}`,
  });

  const tratamentoGer = (shortcut, label, resumo, prescricao) => tratamento(shortcut, label, resumo, prescricao, GRX);

  const MEDICAL_STARTERS = [
    // =========================================================================
    // 00. PESSOAL — DR. ROBERTO ARCANJO
    // =========================================================================
    {
      shortcut: "/nome",
      label: "Meu Nome Completo",
      folder: "00. Pessoal — Dr. Roberto Arcanjo",
      text: `Roberto Willamy Arcanjo Rego Filho`
    },
    {
      shortcut: "/dr",
      label: "Nome Médico com Título (Dr. Roberto Willamy Arcanjo Rego Filho)",
      folder: "00. Pessoal — Dr. Roberto Arcanjo",
      text: `Dr. Roberto Willamy Arcanjo Rego Filho`
    },
    {
      shortcut: "/cpf",
      label: "Meu CPF (Formatado com pontos e traço)",
      folder: "00. Pessoal — Dr. Roberto Arcanjo",
      text: `020.898.673-10`
    },
    {
      shortcut: "/cpfn",
      label: "Meu CPF (Apenas números — para cadastros e sistemas)",
      folder: "00. Pessoal — Dr. Roberto Arcanjo",
      text: `02089867310`
    },
    {
      shortcut: "/email",
      label: "Meu E-mail Principal (robertoarcanjo87@gmail.com)",
      folder: "00. Pessoal — Dr. Roberto Arcanjo",
      text: `robertoarcanjo87@gmail.com`
    },
    {
      shortcut: "/emailg",
      label: "Meu E-mail Geriatria (robertogeriatria@gmail.com)",
      folder: "00. Pessoal — Dr. Roberto Arcanjo",
      text: `robertogeriatria@gmail.com`
    },
    {
      shortcut: "/pix",
      label: "Meus Dados de PIX (CPF ou E-mail)",
      folder: "00. Pessoal — Dr. Roberto Arcanjo",
      text:
`Dados para PIX / Transferência:
• Favorecido: Roberto Willamy Arcanjo Rego Filho
• Chave PIX: {formmenu: name=Chave PIX; default=020.898.673-10 (CPF); 02089867310 (CPF somente números); robertoarcanjo87@gmail.com (E-mail); robertogeriatria@gmail.com (E-mail Geriatria)}`
    },
    {
      shortcut: "/meusdados",
      label: "Ficha Completa de Dados Pessoais e Profissionais (Para Cadastros)",
      folder: "00. Pessoal — Dr. Roberto Arcanjo",
      text:
`Nome completo: Roberto Willamy Arcanjo Rego Filho
CPF: 020.898.673-10 (02089867310)
E-mail principal: robertoarcanjo87@gmail.com
E-mail profissional: robertogeriatria@gmail.com
Especialidades: Clínica Médica · Gastroenterologia · Geriatria`
    },
    {
      shortcut: "/cadastro",
      label: "Preencher Formulário Automaticamente (Nome + Tab + E-mail + Tab + CPF)",
      folder: "00. Pessoal — Dr. Roberto Arcanjo",
      text: `Roberto Willamy Arcanjo Rego Filho{key: tab}robertoarcanjo87@gmail.com{key: tab}02089867310`
    },

    // =========================================================================
    // 01. CLÍNICA MÉDICA & ALTO FLUXO
    // =========================================================================
    {
      shortcut: "/soap",
      label: "Evolução Clínica Rápida (SOAP + Cálculo de IMC)",
      folder: "01. Clínica Médica & Alto Fluxo",
      text:
`# SUBJETIVO (S):
Paciente comparece para atendimento referindo: {formparagraph: name=Queixa e HDA; default=Paciente em acompanhamento clínico, refere bom controle geral.}
• Comorbidades: {formtext: name=Comorbidades; default=Nega comorbidades prévias conhecidas}
• Medicações em uso: {formtext: name=Medicações em uso; default=Nega uso contínuo}
• Alergias: {formtext: name=Alergias; default=Nega alergias medicamentosas}

# OBJETIVO (O):
• Dados Vitais: PA {formtext: name=PA; default=120x80 mmHg} | FC {formtext: name=FC; default=74 bpm} | SpO2 {formtext: name=SpO2; default=98% AA}
• Antropometria: Peso {formtext: name=Peso (kg); default=72} kg | Altura {formtext: name=Altura (m); default=1.70} m | Idade: {formtext: name=Idade; default=45} anos
• IMC Calculado: {=imc(Peso (kg), Altura (m))} kg/m² — {=classImc(Peso (kg), Altura (m), Idade)}
• Exame Físico: BEG, LOTE, corado, hidratado, anictérico, acianótico, afebril.
  - ACV: RCR em 2T, BNF, sem sopros.
  - AR: MV+ bilateralmente, sem ruídos adventícios.
  - Abdome: {formmenu: name=Exame Abdominal; default=Plano, flácido, RHA+, indolor à palpação, sem visceromegalias ou sinais de irritação peritoneal.; Globoso, flácido, RHA+, discreto desconforto em epigástrio à palpação profunda, sem defesa.; Distendido, timpânico, RHA+, doloroso difusamente à palpação profunda, Blumberg negativo.}
  - Extremidades: Pulsos simétricos, panturrilhas livres, sem edemas.

# AVALIAÇÃO (A):
• Hipótese / Diagnóstico: {formtext: name=Hipótese Diagnóstica; default=Em investigação clínica}

# PLANO / CONDUTA (P):
• {formparagraph: name=Conduta; default=1. Orientações dietéticas e comportamentais;\n2. Solicito exames complementares;\n3. Retorno com resultados ou antes se sinais de alarme.}{cursor}`
    },
    {
      shortcut: "/consulta",
      label: "Anamnese Completa de 1ª Consulta (Alto Fluxo)",
      folder: "01. Clínica Médica & Alto Fluxo",
      text:
`ANAMNESE — PRIMEIRA CONSULTA ({time: DD/MM/YYYY})

1. QUEIXA PRINCIPAL: {formtext: name=Queixa Principal}
2. HISTÓRIA DA DOENÇA ATUAL (HDA):
{formparagraph: name=HDA}

3. ANTECEDENTES E CONDIÇÕES CLÍNICAS:
• Patológicos Pregressos: {formtext: name=Comorbidades; default=HAS / DM2 / Dislipidemia — nega outras}
• Cirurgias e Internações: {formtext: name=Cirurgias Prévias; default=Nega cirurgias prévias}
• Medicações de Uso Contínuo: {formparagraph: name=Medicações; default=Em uso regular conforme receita prévia}
• Alergias Medicamentosas/Alimentares: {formtext: name=Alergias; default=Nega alergias conhecidas}
• História Familiar: {formtext: name=História Familiar; default=Nega neoplasias digestivas ou eventos cardiovasculares precoces na família}

4. HÁBITOS DE VIDA E INTERROGATÓRIO SINTOMATOLÓGICO:
• Tabagismo: {formmenu: name=Tabagismo; default=Nega tabagismo; Ex-tabagista; Tabagista ativo} | Etilismo: {formmenu: name=Etilismo; default=Nega etilismo; Etilista social esporádico; Consumo frequente}
• Atividade Física: {formmenu: name=Atividade Física; default=Sedentário; Ativo (3x ou mais/semana); Irregular}
• Sono e Humor: {formtext: name=Sono e Humor; default=Sono reparador, humor estável}
• Hábito Intestinal e Urinário: {formtext: name=Hábito Intestinal e Urinário; default=Fisiológicos, sem queixas}

5. CONDUTA:
{cursor}`
    },
    {
      shortcut: "/ef",
      label: "Exame Físico Completo Normal + Cálculo Automático de IMC",
      folder: "01. Clínica Médica & Alto Fluxo",
      text:
`EXAME FÍSICO:
• Estado Geral: Bom estado geral (BEG), lúcido e orientado no tempo e espaço (LOTE), normocorado, hidratado, anictérico, acianótico, afebril ao toque, eupneico em ar ambiente.
• Sinais Vitais: PA: {formtext: name=PA; default=120x80} mmHg | FC: {formtext: name=FC; default=72} bpm | SpO2: {formtext: name=SpO2; default=98}%
• Antropometria: Peso: {formtext: name=Peso (kg); default=70} kg | Altura: {formtext: name=Altura (m); default=1.70} m | IMC: {=imc(Peso (kg), Altura (m))} kg/m² ({=classImc(Peso (kg), Altura (m), 45)})
• Aparelho Cardiovascular: Ritmo cardíaco regular em 2 tempos, bulhas normofonéticas, sem sopros ou estalidos.
• Aparelho Respiratório: Murmúrio vesicular fisiológico universalmente audível, sem ruídos adventícios.
• Abdome: Plano, flácido, ruídos hidroaéreos presentes e normoativos, timpânico, indolor à palpação superficial e profunda, sem massas ou visceromegalias palpáveis. Sinal de Murphy e Blumberg negativos.{formtoggle: name=Alteração abdominal específica; default=no} Obs. Abdominal: {formtext: name=Detalhe Abdominal; default=Doloroso à palpação profunda de epigástrio, sem sinais de peritonite.}{endformtoggle}
• Extremidades: Perfusão periférica preservada (< 2s), pulsos distais amplos e simétricos, panturrilhas livres e indolores, sem edema de membros inferiores.{cursor}`
    },
    {
      shortcut: "/retorno",
      label: "Evolução Rápida de Retorno e Checagem de Exames",
      folder: "01. Clínica Médica & Alto Fluxo",
      text:
`CONSULTA DE RETORNO ({time: DD/MM/YYYY})

• Evolução clínica no período: {formmenu: name=Evolução; default=Refere melhora significativa dos sintomas após início do tratamento proposto.; Estável, mantendo bom controle clínico e boa tolerância medicamentosa.; Refere melhora parcial dos sintomas, sem sinais de alarme.; Assintomático, trazendo exames solicitados na última consulta.}
• Adesão ao tratamento: {formmenu: name=Adesão; default=Boa adesão medicamentosa e dietética, sem efeitos adversos.; Adesão parcial às medidas dietéticas, boa tolerância às medicações.; Uso irregular da medicação.}
• Exames Complementares Avaliados Hoje:
{formparagraph: name=Exames Avaliados; default=Laboratoriais dentro dos parâmetros esperados para a faixa etária.}
• Exame Físico Sumário: BEG, corado, hidratado, PA {formtext: name=PA; default=120x80 mmHg}, abdome flácido e indolor, sem edemas.
• Conduta:
{formparagraph: name=Conduta de Retorno; default=1. Mantenho conduta clínica e orientações de estilo de vida;\n2. Renovação de prescrição;\n3. Retorno programado em 3 a 6 meses.}{cursor}`
    },
    {
      shortcut: "/checkup",
      label: "Solicitação de Exames — Check-up Laboratorial Completo",
      folder: CEX,
      text:
`SOLICITAÇÃO DE EXAMES COMPLEMENTARES ({formmenu: name=Perfil; default=Check-up Clínico Completo; Check-up Metabólico e Hepático; Check-up Geriátrico / Vitaminas}):

1. Hemograma completo
2. Glicemia de jejum e Hemoglobina Glicada (HbA1c)
3. Colesterol total, HDL, LDL, VLDL e Triglicerídeos
4. Ureia, Creatinina, Sódio, Potássio e Ácido Úrico
5. TGO (AST), TGP (ALT), Fosfatase Alcalina e Gama-GT
6. TSH e T4 livre
7. Ferritina, Ferro sérico e Índice de Saturação de Transferrina
8. Vitamina B12, Ácido Fólico e 25-Hidroxivitamina D
9. EAS (Urina tipo I){if: Perfil = 'Check-up Geriátrico / Vitaminas'}
10. Eletroforese de proteínas séricas, Cálcio iônico, Magnésio, Fósforo e Albumina
11. Parasitológico de fezes e Pesquisa de sangue oculto nas fezes{endif}{formtoggle: name=Incluir PSA (Homens); default=no}
• PSA total e livre{endformtoggle}{formtoggle: name=Incluir Sorologias (Hepatites B e C / HIV / Sífilis); default=no}
• HBsAg, Anti-HBc total, Anti-HBs, Anti-HCV, HIV 1/2 e VDRL{endformtoggle}{formtoggle: name=Incluir USG de Abdome Total e ECG; default=yes}
• Ultrassonografia de Abdome Total
• Eletrocardiograma (ECG) de repouso{endformtoggle}{cursor}`
    },

    // ---- 01. Clínica Médica · Escalas e calculadoras (pontuação e interpretação automáticas) ----
    {
      shortcut: "/ckdepi",
      label: "TFG estimada CKD-EPI 2021 (sem raça) + estágio KDIGO — usa idade, sexo e creatinina do painel",
      folder: CM,
      text:
`FUNÇÃO RENAL — TFG ESTIMADA (CKD-EPI 2021):
• Idade: {formtext: name=Idade; default=} anos | Sexo: {formmenu: name=Sexo; default=Feminino; Masculino} | Creatinina: {formtext: name=Creatinina; default=} mg/dL
• TFG estimada: {if: Idade = '' or Creatinina = ''}preencher idade e creatinina.{else}{=round(142 * pow(min(Creatinina / (Sexo = 'Feminino' ? 0.7 : 0.9), 1), Sexo = 'Feminino' ? -0.241 : -0.302) * pow(max(Creatinina / (Sexo = 'Feminino' ? 0.7 : 0.9), 1), -1.2) * pow(0.9938, Idade) * (Sexo = 'Feminino' ? 1.012 : 1))} mL/min/1,73 m² — {=estagioDrc(142 * pow(min(Creatinina / (Sexo = 'Feminino' ? 0.7 : 0.9), 1), Sexo = 'Feminino' ? -0.241 : -0.302) * pow(max(Creatinina / (Sexo = 'Feminino' ? 0.7 : 0.9), 1), -1.2) * pow(0.9938, Idade) * (Sexo = 'Feminino' ? 1.012 : 1))}{endif}
• Estadiamento completo da DRC exige também a albuminúria (relação albumina/creatinina urinária) e persistência por mais de 3 meses.{cursor}`
    },
    {
      shortcut: "/phq9",
      label: "PHQ-9 — rastreio de depressão (pontuação, gravidade e alerta do item 9)",
      folder: CM,
      text:
`PHQ-9: {formtext: name=Pontuação PHQ-9 (0 a 27); default=} / 27 pontos
Interpretação: {if: Pontuação PHQ-9 (0 a 27) = ''}preencher a pontuação.{elseif: Pontuação PHQ-9 (0 a 27) >= 20}depressão grave (20 a 27).{elseif: Pontuação PHQ-9 (0 a 27) >= 15}depressão moderadamente grave (15 a 19).{elseif: Pontuação PHQ-9 (0 a 27) >= 10}depressão moderada (10 a 14).{elseif: Pontuação PHQ-9 (0 a 27) >= 5}depressão leve (5 a 9).{else}sintomas mínimos (0 a 4).{endif}
Item 9 (pensamentos de morte ou de se ferir): {formmenu: name=Item 9; default=Negativo; Positivo}{if: Item 9 = 'Positivo'}
⚠ ITEM 9 POSITIVO — avaliar risco de suicídio na mesma consulta (plano, meios, tentativas prévias, rede de apoio).{endif}{cursor}`
    },
    {
      shortcut: "/gad7",
      label: "GAD-7 — rastreio de ansiedade (pontuação e gravidade)",
      folder: CM,
      text:
`GAD-7: {formtext: name=Pontuação GAD-7 (0 a 21); default=} / 21 pontos
Interpretação: {if: Pontuação GAD-7 (0 a 21) = ''}preencher a pontuação.{elseif: Pontuação GAD-7 (0 a 21) >= 15}ansiedade grave (15 a 21).{elseif: Pontuação GAD-7 (0 a 21) >= 10}ansiedade moderada (10 a 14) — provável transtorno de ansiedade; avaliar.{elseif: Pontuação GAD-7 (0 a 21) >= 5}ansiedade leve (5 a 9).{else}ansiedade mínima (0 a 4).{endif}{cursor}`
    },
    {
      shortcut: "/curb65",
      label: "CURB-65 — gravidade da pneumonia comunitária e local de tratamento",
      folder: CM,
      text:
`CURB-65 — PNEUMONIA ADQUIRIDA NA COMUNIDADE:
• Confusão mental: {formmenu: name=Confusão mental; default=Não; Sim}
• Ureia > 50 mg/dL: {formmenu: name=Ureia acima de 50; default=Não; Sim}
• Frequência respiratória ≥ 30 irpm: {formmenu: name=FR 30 ou mais; default=Não; Sim}
• PAS < 90 ou PAD ≤ 60 mmHg: {formmenu: name=Hipotensão; default=Não; Sim}
• Idade ≥ 65 anos: {formmenu: name=Idade 65 ou mais; default=Não; Sim}
Pontuação: {=(Confusão mental = 'Sim' ? 1 : 0) + (Ureia acima de 50 = 'Sim' ? 1 : 0) + (FR 30 ou mais = 'Sim' ? 1 : 0) + (Hipotensão = 'Sim' ? 1 : 0) + (Idade 65 ou mais = 'Sim' ? 1 : 0)} / 5 — {if: (Confusão mental = 'Sim' ? 1 : 0) + (Ureia acima de 50 = 'Sim' ? 1 : 0) + (FR 30 ou mais = 'Sim' ? 1 : 0) + (Hipotensão = 'Sim' ? 1 : 0) + (Idade 65 ou mais = 'Sim' ? 1 : 0) >= 3}pneumonia grave: internação (avaliar UTI se 4 ou 5).{elseif: (Confusão mental = 'Sim' ? 1 : 0) + (Ureia acima de 50 = 'Sim' ? 1 : 0) + (FR 30 ou mais = 'Sim' ? 1 : 0) + (Hipotensão = 'Sim' ? 1 : 0) + (Idade 65 ou mais = 'Sim' ? 1 : 0) = 2}considerar internação ou tratamento supervisionado.{else}baixo risco: tratamento ambulatorial, se condições sociais e saturação permitirem.{endif}{cursor}`
    },
    {
      shortcut: "/cha2ds2va",
      label: "CHA₂DS₂-VA — risco de AVC na fibrilação atrial (ESC 2024, sem critério de sexo)",
      folder: CM,
      text:
`CHA₂DS₂-VA — FIBRILAÇÃO ATRIAL:
• Insuficiência cardíaca: {formmenu: name=C Insuficiência cardíaca (1 ponto); default=0; 1}
• Hipertensão: {formmenu: name=H Hipertensão (1 ponto); default=0; 1}
• Idade ≥ 75 anos: {formmenu: name=A2 Idade 75 ou mais (2 pontos); default=0; 2}
• Diabetes: {formmenu: name=D Diabetes (1 ponto); default=0; 1}
• AVC, AIT ou tromboembolismo prévio: {formmenu: name=S2 AVC ou AIT prévio (2 pontos); default=0; 2}
• Doença vascular (IAM, doença arterial periférica, placa aórtica): {formmenu: name=V Doença vascular (1 ponto); default=0; 1}
• Idade 65 a 74 anos: {formmenu: name=A Idade 65 a 74 (1 ponto); default=0; 1}
Pontuação: {=C Insuficiência cardíaca (1 ponto) + H Hipertensão (1 ponto) + A2 Idade 75 ou mais (2 pontos) + D Diabetes (1 ponto) + S2 AVC ou AIT prévio (2 pontos) + V Doença vascular (1 ponto) + A Idade 65 a 74 (1 ponto)} — {if: C Insuficiência cardíaca (1 ponto) + H Hipertensão (1 ponto) + A2 Idade 75 ou mais (2 pontos) + D Diabetes (1 ponto) + S2 AVC ou AIT prévio (2 pontos) + V Doença vascular (1 ponto) + A Idade 65 a 74 (1 ponto) >= 2}anticoagulação oral recomendada.{elseif: C Insuficiência cardíaca (1 ponto) + H Hipertensão (1 ponto) + A2 Idade 75 ou mais (2 pontos) + D Diabetes (1 ponto) + S2 AVC ou AIT prévio (2 pontos) + V Doença vascular (1 ponto) + A Idade 65 a 74 (1 ponto) = 1}considerar anticoagulação oral (decisão compartilhada).{else}anticoagulação não indicada.{endif} Avaliar risco de sangramento (/hasbled).{cursor}`
    },
    {
      shortcut: "/hasbled",
      label: "HAS-BLED — risco de sangramento em anticoagulação",
      folder: CM,
      text:
`HAS-BLED — RISCO DE SANGRAMENTO:
• Hipertensão não controlada (PAS > 160 mmHg): {formmenu: name=H Hipertensão não controlada; default=0; 1}
• Função renal alterada (diálise, transplante ou creatinina ≥ 2,3 mg/dL): {formmenu: name=A Renal; default=0; 1}
• Função hepática alterada (cirrose ou bilirrubina > 2x e transaminases > 3x o normal): {formmenu: name=A Hepática; default=0; 1}
• AVC prévio: {formmenu: name=S AVC prévio; default=0; 1}
• Sangramento prévio ou predisposição: {formmenu: name=B Sangramento; default=0; 1}
• INR lábil (em uso de varfarina): {formmenu: name=L INR lábil; default=0; 1}
• Idade > 65 anos: {formmenu: name=E Idade acima de 65; default=0; 1}
• Antiagregante ou anti-inflamatório: {formmenu: name=D Medicamentos; default=0; 1}
• Álcool (≥ 8 doses por semana): {formmenu: name=D Álcool; default=0; 1}
Pontuação: {=H Hipertensão não controlada + A Renal + A Hepática + S AVC prévio + B Sangramento + L INR lábil + E Idade acima de 65 + D Medicamentos + D Álcool} — {if: H Hipertensão não controlada + A Renal + A Hepática + S AVC prévio + B Sangramento + L INR lábil + E Idade acima de 65 + D Medicamentos + D Álcool >= 3}alto risco de sangramento: corrigir fatores modificáveis e acompanhar de perto (não contraindica por si só a anticoagulação).{else}risco de sangramento baixo a moderado.{endif}{cursor}`
    },

    // =========================================================================
    // 01.1. CLÍNICA MÉDICA · PEDIDOS DE EXAMES (insere na hora, sem janela)
    // =========================================================================
    exame("/has.ex", "Hipertensão arterial — avaliação inicial e lesão de órgão-alvo · I10",
`Solicito:

Hemograma completo
Glicemia de jejum e hemoglobina glicada
Colesterol total e frações, triglicerídeos
Creatinina (com TFG estimada)
Sódio e potássio
Ácido úrico
Urina tipo I (EAS)
Relação albumina/creatinina em amostra isolada de urina
Eletrocardiograma de repouso

Hipótese diagnóstica: hipertensão arterial sistêmica (I10)

Observação: confirmar o diagnóstico com MAPA ou MRPA quando possível. Hipertensão resistente, de início abrupto ou com potássio baixo: investigar causas secundárias (aldosteronismo primário, doença renal, apneia do sono).`, CEX),

    exame("/dm.ex", "Diabetes tipo 2 — diagnóstico e seguimento (rim, olhos, pés) · E11.9",
`Solicito:

Glicemia de jejum
Hemoglobina glicada
Colesterol total e frações, triglicerídeos
Creatinina (com TFG estimada)
Relação albumina/creatinina em amostra isolada de urina
Potássio
TGO (AST) e TGP (ALT)
Vitamina B12 (se uso de metformina)
Urina tipo I (EAS)
Eletrocardiograma de repouso
Mapeamento de retina (fundoscopia)

Hipótese diagnóstica: diabetes mellitus tipo 2 (E11.9)

Observação: hemoglobina glicada a cada 3 meses até a meta e depois a cada 6 meses. Albuminúria, creatinina e fundo de olho anualmente. Exame dos pés com monofilamento em toda consulta anual.`, CEX),

    exame("/dislipidemia.ex", "Dislipidemia — perfil lipídico e causas secundárias · E78.5",
`Solicito:

Colesterol total e frações (HDL, LDL e não-HDL)
Triglicerídeos
Glicemia de jejum e hemoglobina glicada
TSH
Creatinina
TGO (AST) e TGP (ALT)
CPK (se for iniciar estatina com sintomas musculares prévios)
Lipoproteína (a) (1 vez na vida, se história familiar de doença cardiovascular precoce)

Hipótese diagnóstica: dislipidemia (E78.5)

Observação: o jejum não é obrigatório, exceto se triglicerídeos > 440 mg/dL. LDL ≥ 190 mg/dL: pensar em hipercolesterolemia familiar. Repetir o perfil 6 a 12 semanas após iniciar ou ajustar o tratamento.`, CEX),

    exame("/tireoide.ex", "Tireoide — função, anticorpos e ultrassonografia · E03.9 / E05.9",
`Solicito:

TSH
T4 livre
Anti-TPO
Anti-tireoglobulina
TRAb (se TSH suprimido)
Ultrassonografia de tireoide (se nódulo palpável ou bócio)

Hipótese diagnóstica: disfunção tireoidiana a esclarecer (E03.9 / E05.9)

Observação: TSH alterado com T4 livre normal: repetir em 6 a 12 semanas antes de tratar (exceto gestação). Nódulo ≥ 1 cm com características suspeitas: punção aspirativa conforme classificação TI-RADS.`, CEX),

    exame("/obesidade.ex", "Obesidade — avaliação metabólica antes do tratamento · E66.9",
`Solicito:

Hemograma completo
Glicemia de jejum, hemoglobina glicada e insulina de jejum
Colesterol total e frações, triglicerídeos
TGO (AST), TGP (ALT) e gama-GT
Creatinina e ácido úrico
TSH e T4 livre
Vitamina D (25-OH) e vitamina B12
Ultrassonografia de abdome total

Hipótese diagnóstica: obesidade (E66.9)

Observação: registrar peso, IMC e circunferência abdominal. Rastrear apneia do sono (ronco, sonolência diurna) e esteatose hepática. Suspeita de Cushing: cortisol salivar noturno ou teste de supressão com dexametasona.`, CEX),

    exame("/drc.ex", "Doença renal crônica — estadiamento e complicações · N18.9",
`Solicito:

Creatinina (com TFG estimada) e ureia
Relação albumina/creatinina em amostra isolada de urina
Urina tipo I (EAS)
Sódio, potássio, cálcio e fósforo
PTH
Vitamina D (25-OH)
Gasometria venosa (bicarbonato)
Hemograma completo
Ferritina e saturação de transferrina
Glicemia de jejum e hemoglobina glicada
Colesterol total e frações, triglicerídeos
Ultrassonografia de rins e vias urinárias

Hipótese diagnóstica: doença renal crônica (N18.9)

Observação: estadiar pela TFG (/ckdepi) e pela albuminúria. TFG < 30, queda rápida da função, albuminúria > 300 mg/g ou hematúria glomerular: encaminhar ao nefrologista.`, CEX),

    exame("/preop.ex", "Avaliação pré-operatória (cirurgia eletiva) · Z01.8",
`Solicito:

Hemograma completo
Coagulograma (TP/INR e TTPa)
Glicemia de jejum
Creatinina
Sódio e potássio
Eletrocardiograma de repouso
Radiografia de tórax (se doença cardiopulmonar ou sintomas)

Indicação: avaliação pré-operatória (Z01.8)

Observação: ajustar os exames ao porte da cirurgia e às doenças do paciente (hemoglobina glicada se diabetes; teste de gravidez em mulheres em idade fértil). Orientar suspensão de anticoagulantes, antiagregantes e medicamentos para diabetes/emagrecimento (semaglutida, tirzepatida) conforme a cirurgia.`, CEX),

    exame("/fadiga.ex", "Cansaço e fadiga — investigação inicial · R53",
`Solicito:

Hemograma completo
Ferritina
Vitamina B12
Vitamina D (25-OH)
Glicemia de jejum e hemoglobina glicada
TSH e T4 livre
Creatinina e ureia
Sódio, potássio e cálcio
TGO (AST) e TGP (ALT)
PCR (proteína C reativa) e VHS
Urina tipo I (EAS)

Hipótese diagnóstica: fadiga a esclarecer (R53)

Observação: rastrear depressão e ansiedade (/phq9, /gad7), apneia do sono, uso de álcool e medicações. Perda de peso, febre, sudorese noturna ou adenomegalias: ampliar investigação.`, CEX),

    exame("/itu.ex", "Infecção urinária — urina tipo I e urocultura · N39.0",
`Solicito:

Urina tipo I (EAS)
Urocultura com antibiograma

Hipótese diagnóstica: infecção do trato urinário (N39.0)

Observação: cistite não complicada na mulher dispensa urocultura de rotina. Solicitar urocultura em homens, gestantes, recorrência, falha de tratamento, febre ou dor lombar. Coletar antes de iniciar o antibiótico (jato médio, primeira urina da manhã ou após 2 horas sem urinar).`, CEX),

    exame("/ist.ex", "Rastreio de infecções sexualmente transmissíveis · Z11.3",
`Solicito:

Anti-HIV 1 e 2 (mediante consentimento do paciente)
VDRL (ou teste treponêmico)
HBsAg
Anti-HBs
Anti-HBc total
Anti-HCV
Pesquisa de Chlamydia trachomatis e Neisseria gonorrhoeae por PCR (urina de primeiro jato ou swab)

Indicação: rastreamento de infecções sexualmente transmissíveis (Z11.3)

Observação: VDRL reagente → teste treponêmico confirmatório e titulação. Anti-HBs negativo com HBsAg negativo: vacinar contra hepatite B. Avaliar indicação de PrEP para HIV.`, CEX),

    exame("/gota.ex", "Gota e hiperuricemia — ácido úrico e função renal · M10.9",
`Solicito:

Ácido úrico
Creatinina (com TFG estimada) e ureia
Hemograma completo
PCR (proteína C reativa) e VHS
Glicemia de jejum e hemoglobina glicada
Colesterol total e frações, triglicerídeos
TGO (AST) e TGP (ALT)
Radiografia das articulações acometidas

Hipótese diagnóstica: gota (M10.9)

Observação: o ácido úrico pode estar normal durante a crise; repetir 2 a 4 semanas depois. Diagnóstico de certeza pela punção articular com cristais de urato. Meta com alopurinol: ácido úrico < 6 mg/dL (< 5 se tofos).`, CEX),

    // =========================================================================
    // 01.2. CLÍNICA MÉDICA · TRATAMENTOS (janela rápida: Enter insere; resumo clínico opcional)
    // =========================================================================
    tratamento("/has", "Hipertensão arterial — anti-hipertensivo inicial (escolha na janela)",
`Hipertensão arterial (PA ≥ 140/90 mmHg confirmada). Estágio 1 de baixo risco: mudança de estilo de vida por 3 a 6 meses pode preceder o remédio. Estágio 1 de alto risco e estágios 2 e 3: iniciar medicação; combinação em dose baixa é preferida na maioria (Diretriz Brasileira de Hipertensão). Meta geral < 130/80 mmHg se tolerada. IECA/BRA: dosar potássio e creatinina em 2 a 4 semanas; contraindicados na gestação; nunca associar IECA com BRA. Tosse seca com enalapril: trocar por losartana. Exames: /has.ex.`,
`Uso oral

{note}{formmenu: name=Anti-hipertensivo; default=Losartana 50 mg + anlodipino 5 mg (combinação); Losartana 50 mg; Enalapril 10 mg; Anlodipino 5 mg; Losartana 50 mg + hidroclorotiazida 12,5 mg}{endnote}{if: Anti-hipertensivo contains 'anlodipino 5 mg (combinação)'}1. Losartana potássica 50 mg ........ 30 comprimidos
   Tomar 1 comprimido pela manhã, de uso contínuo.

2. Besilato de anlodipino 5 mg ........ 30 comprimidos
   Tomar 1 comprimido pela manhã, de uso contínuo.{elseif: Anti-hipertensivo contains 'hidroclorotiazida'}1. Losartana potássica 50 mg + hidroclorotiazida 12,5 mg ........ 30 comprimidos
   Tomar 1 comprimido pela manhã, de uso contínuo.{elseif: Anti-hipertensivo contains 'Enalapril'}1. Maleato de enalapril 10 mg ........ 60 comprimidos
   Tomar 1 comprimido de 12 em 12 horas, de uso contínuo.{elseif: Anti-hipertensivo contains 'Anlodipino'}1. Besilato de anlodipino 5 mg ........ 30 comprimidos
   Tomar 1 comprimido pela manhã, de uso contínuo.{else}1. Losartana potássica 50 mg ........ 30 comprimidos
   Tomar 1 comprimido pela manhã, de uso contínuo.{endif}

Orientações:
- Tomar todos os dias, mesmo com a pressão normal; não suspender por conta própria.
- Reduzir o sal (menos de 1 colher de chá por dia, somando tudo) e alimentos industrializados.
- Atividade física 150 minutos por semana; perder peso se necessário; evitar álcool e cigarro.
- Medir a pressão em casa e anotar os valores para trazer no retorno.
- Retorno em 4 semanas.`, CRX),

    tratamento("/dm2", "Diabetes tipo 2 — metformina com titulação (+ iSGLT2 opcional na janela)",
`Diabetes tipo 2. Metformina é a base (começar com dose baixa e subir para reduzir efeitos digestivos; liberação prolongada é mais bem tolerada). Contraindicada se TFG < 30; TFG 30 a 45: máximo 1 g/dia. Suspender em contraste iodado se TFG < 45, em cirurgias e em quadros agudos graves. Dosar B12 periodicamente. iSGLT2 (dapagliflozina, empagliflozina) acrescenta proteção cardiovascular e renal (indicar se doença cardiovascular, insuficiência cardíaca ou DRC); risco de infecção genital e cetoacidose euglicêmica; suspender 3 dias antes de cirurgias. Meta individual de HbA1c, em geral < 7%. Exames: /dm.ex.`,
`Uso oral

1. Cloridrato de metformina 500 mg, liberação prolongada (Glifage XR, genérico) ........ 120 comprimidos
   Semana 1: 1 comprimido no jantar. Semana 2: 2 comprimidos no jantar. Semana 3: 3 comprimidos no jantar. A partir da semana 4: 4 comprimidos (2 g) no jantar, de uso contínuo.

{formtoggle: name=Associar iSGLT2 (dapagliflozina); default=no}2. Dapagliflozina 10 mg (Forxiga, genérico) ........ 30 comprimidos
   Tomar 1 comprimido pela manhã, de uso contínuo.

{endformtoggle}Orientações:
- Tomar a metformina junto com a refeição; gases e fezes amolecidas no início costumam passar.
- Reduzir açúcar, doces, refrigerante, suco e farinha branca; preferir verduras, legumes, proteínas e grãos integrais.
- Atividade física regular: caminhada de 30 minutos, 5 vezes por semana.
- Cuidar dos pés todos os dias e não andar descalço.{if: Associar iSGLT2 (dapagliflozina)}
- Com a dapagliflozina: beber bastante água e manter boa higiene íntima; suspender e procurar atendimento se vômitos, dor abdominal ou mal-estar intenso.{endif}
- Retorno em 3 meses com hemoglobina glicada.`, CRX),

    tratamento("/dislipidemia", "Dislipidemia — estatina (escolha a estatina e a dose na janela)",
`Dislipidemia. A meta de LDL depende do risco cardiovascular: muito alto risco < 50 mg/dL; alto < 70; intermediário < 100; baixo < 130 (Diretriz Brasileira de Dislipidemias). Estatina de alta potência: atorvastatina 40-80 mg ou rosuvastatina 20-40 mg. Dor muscular: dosar CPK; suspender se CPK > 10x o normal ou sintomas intoleráveis. Repetir perfil lipídico e transaminases em 6 a 12 semanas. Fora da meta com estatina máxima tolerada: associar ezetimiba 10 mg. Exames: /dislipidemia.ex.`,
`Uso oral

{note}{formmenu: name=Estatina; default=Rosuvastatina 10 mg; Rosuvastatina 20 mg; Atorvastatina 20 mg; Atorvastatina 40 mg; Atorvastatina 80 mg}{endnote}{if: Estatina contains 'Rosuvastatina 20'}1. Rosuvastatina cálcica 20 mg ........ 30 comprimidos
   Tomar 1 comprimido ao dia, sempre no mesmo horário, de uso contínuo.{elseif: Estatina contains 'Rosuvastatina'}1. Rosuvastatina cálcica 10 mg ........ 30 comprimidos
   Tomar 1 comprimido ao dia, sempre no mesmo horário, de uso contínuo.{elseif: Estatina contains '80'}1. Atorvastatina cálcica 80 mg ........ 30 comprimidos
   Tomar 1 comprimido à noite, de uso contínuo.{elseif: Estatina contains '40'}1. Atorvastatina cálcica 40 mg ........ 30 comprimidos
   Tomar 1 comprimido à noite, de uso contínuo.{else}1. Atorvastatina cálcica 20 mg ........ 30 comprimidos
   Tomar 1 comprimido à noite, de uso contínuo.{endif}

Orientações:
- Reduzir frituras, carnes gordas, embutidos, manteiga, doces e ultraprocessados.
- Preferir peixes, azeite, castanhas, aveia, frutas, verduras e legumes.
- Atividade física regular; parar de fumar.
- Avisar se dor muscular forte, fraqueza ou urina escura.
- Repetir os exames em 6 a 12 semanas.`, CRX),

    tratamento("/hipotireoidismo", "Hipotireoidismo — levotiroxina (escolha a dose na janela)",
`Hipotireoidismo primário. Dose plena estimada de levotiroxina: cerca de 1,6 mcg/kg/dia em adulto jovem sem cardiopatia. Cardiopata ou idoso: começar com 25 a 50 mcg e subir 12,5 a 25 mcg a cada 4 a 6 semanas. Hipotireoidismo subclínico: tratar se TSH > 10 mU/L, ou entre 4,5 e 10 com sintomas, anti-TPO positivo ou desejo de gestação. Controle com TSH em 6 a 8 semanas após cada ajuste. Ferro, cálcio, IBP e colestiramina reduzem a absorção. Exames: /tireoide.ex.`,
`Uso oral

1. Levotiroxina sódica {formmenu: name=Dose de levotiroxina; default=50 mcg; 25 mcg; 75 mcg; 88 mcg; 100 mcg; 112 mcg; 125 mcg; 150 mcg} (Euthyrox, Synthroid, Puran T4, genérico) ........ 30 comprimidos
   Tomar 1 comprimido pela manhã, em jejum, com água, 30 a 60 minutos antes do café, de uso contínuo.

Orientações:
- Tomar todos os dias no mesmo horário; não trocar de marca sem avisar.
- Separar de cálcio, ferro, antiácido e leite por pelo menos 4 horas.
- Avisar se palpitação, tremor, insônia ou perda de peso rápida.
- Repetir TSH em 6 a 8 semanas.`, CRX),

    tratamento("/itu", "Cistite não complicada na mulher — fosfomicina ou nitrofurantoína (escolha na janela)",
`Cistite aguda não complicada na mulher não gestante (disúria, polaciúria, urgência, sem febre e sem dor lombar). Não é cistite simples — e pede urocultura e outro esquema: homem, gestante, febre, dor lombar (pielonefrite), sonda, imunossupressão ou recorrência. Nitrofurantoína: evitar se TFG < 30. Fenazopiridina só alivia a dor (deixa a urina laranja) e não trata a infecção. Antibióticos: receita em 2 vias. Exames se necessário: /itu.ex.`,
`Uso oral

{note}{formmenu: name=Antibiótico; default=Fosfomicina 3 g dose única; Nitrofurantoína 100 mg por 5 dias}{endnote}{if: Antibiótico contains 'Nitrofurantoína'}1. Nitrofurantoína 100 mg (Macrodantina, genérico) ........ 20 cápsulas
   Tomar 1 cápsula de 6 em 6 horas, após as refeições, por 5 dias.{else}1. Fosfomicina trometamol 3 g, sachê (Monuril, genérico) ........ 1 sachê
   Diluir o sachê em 1/2 copo de água e tomar em dose única, à noite, com a bexiga vazia, após urinar.{endif}

{formtoggle: name=Associar fenazopiridina para dor; default=yes}2. Cloridrato de fenazopiridina 200 mg (Pyridium) ........ 6 comprimidos
   Tomar 1 comprimido de 8 em 8 horas, se ardência, por no máximo 2 dias.

{endformtoggle}Orientações:
- Beber bastante água e não segurar a urina.
- Procurar atendimento se febre, calafrios, dor nas costas, vômitos ou se não melhorar em 48 a 72 horas.`, CRX),

    tratamento("/ivas", "Resfriado comum / infecção viral das vias aéreas — tratamento sintomático",
`Infecção viral das vias aéreas superiores (resfriado comum): coriza, obstrução nasal, dor de garganta leve, tosse, febre baixa; melhora em 7 a 10 dias. Antibiótico não indicado. Reavaliar se febre alta persistente, falta de ar, piora após melhora inicial ou sintomas por mais de 10 dias (pensar em sinusite bacteriana ou pneumonia).`,
`Uso oral

1. Dipirona 500 mg ........ 1 caixa
   Tomar 1 a 2 comprimidos de 6 em 6 horas, se dor ou febre.

Uso nasal

2. Cloreto de sódio 0,9% (soro fisiológico) ........ 1 frasco
   Aplicar 3 a 5 mL em cada narina, 4 a 6 vezes ao dia, para lavagem nasal.

Orientações:
- Repouso, boa hidratação e alimentação leve.
- Mel (1 colher de chá) pode aliviar a tosse.
- Lavar as mãos com frequência e cobrir a boca ao tossir.
- Procurar atendimento se falta de ar, febre alta por mais de 3 dias, dor no peito ou piora depois de ter melhorado.`, CRX),

    tratamento("/sinusite", "Rinossinusite bacteriana aguda — amoxicilina ou doxiciclina (escolha na janela)",
`Rinossinusite bacteriana aguda: sintomas por mais de 10 dias sem melhora, piora após melhora inicial (dupla piora) ou quadro grave (febre ≥ 39 °C com secreção purulenta e dor facial por 3 a 4 dias). Antes disso, a maioria é viral e não precisa de antibiótico. Amoxicilina é a 1ª linha; amoxicilina-clavulanato se uso recente de antibiótico ou falha; doxiciclina se alergia à penicilina. Antibióticos: receita em 2 vias.`,
`Uso oral

{note}{formmenu: name=Antibiótico; default=Amoxicilina 875 mg; Amoxicilina + clavulanato 875/125 mg; Doxiciclina 100 mg (alergia à penicilina)}{endnote}{if: Antibiótico contains 'clavulanato'}1. Amoxicilina 875 mg + clavulanato de potássio 125 mg (Clavulin BD, genérico) ........ 14 comprimidos
   Tomar 1 comprimido de 12 em 12 horas, junto às refeições, por 7 dias.{elseif: Antibiótico contains 'Doxiciclina'}1. Doxiciclina 100 mg (Vibramicina, genérico) ........ 14 comprimidos
   Tomar 1 comprimido de 12 em 12 horas, com água, sem deitar por 30 minutos, por 7 dias.{else}1. Amoxicilina 875 mg (Amoxil BD, genérico) ........ 14 comprimidos
   Tomar 1 comprimido de 12 em 12 horas, por 7 dias.{endif}

Uso nasal

2. Cloreto de sódio 0,9% (soro fisiológico) ........ 1 frasco
   Aplicar 5 a 10 mL em cada narina, 3 a 4 vezes ao dia, para lavagem nasal.

Uso oral

3. Dipirona 500 mg ........ 1 caixa
   Tomar 1 a 2 comprimidos de 6 em 6 horas, se dor ou febre.

Orientações:
- Usar o antibiótico até o fim, mesmo que melhore antes.
- Procurar atendimento se inchaço ou vermelhidão ao redor dos olhos, alteração da visão, dor de cabeça forte ou rigidez de nuca.`, CRX),

    tratamento("/faringite", "Faringoamigdalite estreptocócica — amoxicilina, penicilina benzatina ou azitromicina",
`Faringoamigdalite bacteriana (estreptocócica): febre, exsudato amigdaliano, adenomegalia cervical dolorosa, ausência de tosse (Centor/McIsaac ≥ 3, de preferência com teste rápido). Coriza, tosse, rouquidão e conjuntivite sugerem quadro viral, sem antibiótico. Tratar por 10 dias para prevenir febre reumática; penicilina benzatina garante adesão. Azitromicina só na alergia à penicilina. Antibióticos: receita em 2 vias.`,
`{note}{formmenu: name=Antibiótico; default=Amoxicilina 500 mg por 10 dias; Penicilina benzatina 1.200.000 UI dose única; Azitromicina 500 mg (alergia à penicilina)}{endnote}{if: Antibiótico contains 'Penicilina'}Uso intramuscular

1. Benzilpenicilina benzatina 1.200.000 UI (Benzetacil, genérico) ........ 1 frasco-ampola
   Aplicar 1 frasco-ampola por via intramuscular profunda, em dose única.{elseif: Antibiótico contains 'Azitromicina'}Uso oral

1. Azitromicina 500 mg ........ 3 comprimidos
   Tomar 1 comprimido ao dia, por 3 dias.{else}Uso oral

1. Amoxicilina 500 mg (Amoxil, genérico) ........ 30 cápsulas
   Tomar 1 cápsula de 8 em 8 horas, por 10 dias.{endif}

Uso oral

2. Dipirona 500 mg ........ 1 caixa
   Tomar 1 a 2 comprimidos de 6 em 6 horas, se dor ou febre.

Orientações:
- Completar o tratamento, mesmo que melhore em 2 ou 3 dias.
- Alimentos frios e pastosos aliviam a dor.
- Procurar atendimento se dificuldade para abrir a boca, engolir saliva ou respirar, ou se a febre continuar após 48 horas de antibiótico.`, CRX),

    tratamento("/lombalgia", "Lombalgia aguda inespecífica — analgésico + anti-inflamatório curto (+ relaxante opcional)",
`Lombalgia aguda inespecífica (< 6 semanas, sem sinais de alarme). Sinais de alarme que pedem investigação: déficit neurológico progressivo, alteração esfincteriana ou anestesia em sela (síndrome da cauda equina — emergência), febre, perda de peso, história de câncer, trauma importante, uso de corticoide ou imunossupressão. Manter atividade é melhor que repouso. Exame de imagem não é necessário nas primeiras 6 semanas sem alarme. Anti-inflamatório: evitar se doença renal, úlcera, anticoagulação ou insuficiência cardíaca. Ciclobenzaprina causa sonolência.`,
`Uso oral

1. Dipirona 500 mg ........ 1 caixa
   Tomar 1 a 2 comprimidos de 6 em 6 horas, se dor.

2. Ibuprofeno 600 mg ........ 15 comprimidos
   Tomar 1 comprimido de 8 em 8 horas, após as refeições, por 5 dias.

{formtoggle: name=Associar relaxante muscular (ciclobenzaprina); default=no}3. Cloridrato de ciclobenzaprina 5 mg (Miosan, genérico) ........ 7 comprimidos
   Tomar 1 comprimido à noite, por até 7 dias. Pode dar sono: não dirigir após tomar.

{endformtoggle}Orientações:
- Manter as atividades do dia a dia dentro do tolerável; evitar ficar deitado.
- Calor local por 20 minutos, 2 a 3 vezes ao dia.
- Caminhadas leves e alongamentos orientados.
- Procurar emergência se fraqueza nas pernas, dormência na região genital ou perda do controle da urina ou das fezes.
- Retorno se não melhorar em 4 a 6 semanas.`, CRX),

    tratamento("/gota", "Crise de gota — colchicina, anti-inflamatório ou prednisona (escolha na janela)",
`Crise aguda de gota. Tratar o quanto antes (idealmente nas primeiras 24 horas). Colchicina em dose baixa é tão eficaz quanto a dose alta e mais bem tolerada; reduzir dose na DRC e evitar com claritromicina e outros inibidores fortes do CYP3A4. Anti-inflamatório: evitar se doença renal, úlcera, anticoagulação ou insuficiência cardíaca. Prednisona é alternativa segura nessas situações. Não iniciar nem suspender alopurinol durante a crise; iniciar 2 a 4 semanas após, com profilaxia (colchicina 0,5 mg/dia), se ≥ 2 crises por ano, tofos, DRC ou litíase. Exames: /gota.ex.`,
`Uso oral

{note}{formmenu: name=Tratamento da crise; default=Colchicina 0,5 mg; Naproxeno 500 mg; Prednisona 20 mg}{endnote}{if: Tratamento da crise contains 'Naproxeno'}1. Naproxeno 500 mg ........ 14 comprimidos
   Tomar 1 comprimido de 12 em 12 horas, após as refeições, por 5 a 7 dias.{elseif: Tratamento da crise contains 'Prednisona'}1. Prednisona 20 mg ........ 10 comprimidos
   Tomar 2 comprimidos (40 mg) pela manhã, após o café, por 5 dias.{else}1. Colchicina 0,5 mg ........ 20 comprimidos
   No início da crise: 2 comprimidos (1 mg) e mais 1 comprimido (0,5 mg) após 1 hora. A partir do dia seguinte: 1 comprimido de 12 em 12 horas até a dor passar. Suspender se diarreia.{endif}

Orientações:
- Repouso da articulação e gelo (envolto em pano) por 20 minutos, várias vezes ao dia.
- Beber 2 litros de água por dia.
- Evitar bebida alcoólica (principalmente cerveja), carnes vermelhas, vísceras, frutos do mar e bebidas adoçadas com frutose.
- Retorno em 2 a 4 semanas para avaliar tratamento de manutenção.`, CRX),

    tratamento("/tabagismo", "Cessação do tabagismo — adesivo de nicotina + goma (+ bupropiona opcional)",
`Cessação do tabagismo. Terapia de reposição de nicotina (TRN) combinada (adesivo + goma ou pastilha para a fissura) é mais eficaz que isolada. Adesivo de 21 mg para quem fuma 20 ou mais cigarros por dia; 14 mg para menos de 20. Bupropiona: iniciar 1 a 2 semanas antes da data de parada; contraindicada se convulsão, transtorno alimentar, uso de IMAO ou abstinência alcoólica; pode causar insônia e boca seca; receita de controle especial (C1). Disponível gratuitamente no programa de controle do tabagismo do SUS. Combinar com abordagem cognitivo-comportamental.`,
`Uso transdérmico

1. Nicotina 21 mg/24 h, adesivo (Niquitin, Nicotinell) ........ 28 adesivos
   Aplicar 1 adesivo pela manhã em pele limpa e sem pelos, trocando o local a cada dia, por 4 semanas. Depois: 14 mg por 4 semanas e 7 mg por 4 semanas.

Uso oral

2. Nicotina 2 mg, goma de mascar ........ 1 caixa
   Mascar 1 goma quando houver vontade forte de fumar, até 10 por dia: mastigar até sentir o sabor, deixar parada entre a bochecha e a gengiva e repetir por 30 minutos.

{formtoggle: name=Associar bupropiona; default=no}3. Cloridrato de bupropiona 150 mg, liberação prolongada ........ 60 comprimidos
   Tomar 1 comprimido pela manhã por 3 dias; depois 1 comprimido pela manhã e 1 às 16 horas, por 12 semanas. Parar de fumar entre o 8º e o 14º dia de uso.

{endformtoggle}Orientações:
- Marcar uma data para parar de fumar nas próximas 2 semanas.
- Retirar cigarros, cinzeiros e isqueiros de casa, do carro e do trabalho.
- Nos momentos de vontade: beber água, escovar os dentes, caminhar; a fissura passa em poucos minutos.
- Evitar álcool e café nas primeiras semanas, que lembram o cigarro.
- Retorno em 2 semanas.`, CRX),

    tratamento("/enxaqueca", "Crise de enxaqueca — analgésico/anti-inflamatório + antiemético ou triptano (escolha na janela)",
`Enxaqueca (cefaleia pulsátil, unilateral, moderada a forte, com náusea, fotofobia ou fonofobia, 4 a 72 horas). Tratar no início da dor. Triptanos: contraindicados em doença coronariana, AVC prévio, doença arterial periférica, HAS não controlada e enxaqueca com aura prolongada ou hemiplégica. Limitar analgésicos a menos de 10 a 15 dias por mês (cefaleia por uso excessivo de medicação). Profilaxia se ≥ 4 crises por mês ou crises incapacitantes: propranolol, amitriptilina, topiramato ou flunarizina. Sinais de alarme (pior dor da vida, início súbito, déficit focal, febre com rigidez de nuca, piora progressiva, início após 50 anos): investigar com urgência.`,
`Uso oral

{note}{formmenu: name=Tratamento da crise; default=Dipirona 1 g + metoclopramida; Naproxeno 550 mg + metoclopramida; Sumatriptana 50 mg}{endnote}{if: Tratamento da crise contains 'Sumatriptana'}1. Succinato de sumatriptana 50 mg (Sumax, genérico) ........ 6 comprimidos
   Tomar 1 comprimido no início da crise. Se a dor voltar, pode repetir após 2 horas. Máximo de 4 comprimidos em 24 horas.{elseif: Tratamento da crise contains 'Naproxeno'}1. Naproxeno sódico 550 mg ........ 10 comprimidos
   Tomar 1 comprimido no início da crise; pode repetir após 12 horas, se necessário.

2. Cloridrato de metoclopramida 10 mg (Plasil, genérico) ........ 10 comprimidos
   Tomar 1 comprimido junto com o item 1, se náusea.{else}1. Dipirona 1 g ........ 10 comprimidos
   Tomar 1 comprimido no início da crise; pode repetir após 6 horas, se necessário.

2. Cloridrato de metoclopramida 10 mg (Plasil, genérico) ........ 10 comprimidos
   Tomar 1 comprimido junto com o item 1, se náusea.{endif}

Orientações:
- Tomar o remédio logo no começo da dor, e descansar em lugar escuro e silencioso.
- Anotar as crises num diário (data, duração, gatilhos, remédio usado).
- Evitar jejum prolongado, privação de sono, excesso de café e álcool.
- Não usar remédio para dor mais de 10 dias por mês.
- Procurar emergência se a pior dor de cabeça da vida, dor súbita, fraqueza, alteração da fala ou da visão, febre com rigidez de nuca.`, CRX),

    // =========================================================================
    // 01.3. CLÍNICA MÉDICA · ORIENTAÇÕES AO PACIENTE
    // =========================================================================
    {
      shortcut: "/dieta.has",
      label: "Alimentação para pressão alta — pouco sal e dieta DASH (paciente)",
      folder: CPT,
      text:
`ALIMENTAÇÃO PARA CONTROLAR A PRESSÃO

- Sal: no máximo 1 colher de chá rasa por dia (5 g), somando tudo o que é usado na comida.
- Evitar temperos prontos, caldos em cubo, embutidos (salsicha, presunto, mortadela, salame), enlatados, salgadinhos e comida congelada pronta.
- Temperar com alho, cebola, limão, ervas e especiarias.
- Comer frutas, verduras e legumes todos os dias (pelo menos 5 porções).
- Preferir leite e derivados desnatados, grãos integrais, feijão, peixe, frango e castanhas.
- Reduzir doces, refrigerantes e frituras.
- Limitar o álcool e não fumar.
- Ler o rótulo: escolher produtos com menos sódio.`
    },
    {
      shortcut: "/dm.orient",
      label: "Diabetes — hipoglicemia (regra dos 15), cuidados com os pés e monitorização (paciente)",
      folder: CPT,
      text:
`ORIENTAÇÕES PARA QUEM TEM DIABETES

HIPOGLICEMIA (açúcar baixo: tremor, suor frio, fome, tontura, confusão):
- Medir a glicemia, se possível. Abaixo de 70 mg/dL: tomar 15 g de açúcar rápido (1 colher de sopa de açúcar em água, ou 1 copo de suco ou refrigerante comum).
- Medir de novo em 15 minutos; se continuar abaixo de 70, repetir.
- Depois que melhorar, fazer um lanche. Se desmaiar, não dar nada pela boca: chamar o SAMU (192).

CUIDADOS COM OS PÉS:
- Olhar os pés todos os dias (use espelho), procurando feridas, bolhas ou vermelhidão.
- Lavar e secar bem, inclusive entre os dedos; hidratar, mas não entre os dedos.
- Cortar as unhas retas; não tirar cutículas nem calos em casa.
- Não andar descalço; usar sapatos confortáveis e meias sem costura apertada.

NO DIA A DIA:
- Tomar os remédios nos horários certos e não pular refeições.
- Anotar as glicemias medidas e trazer no retorno.
- Fazer o exame de fundo de olho e de urina todo ano.`
    },
    {
      shortcut: "/atividade.fisica",
      label: "Atividade física — recomendação para adultos (paciente)",
      folder: CPT,
      text:
`ATIVIDADE FÍSICA

- Meta: 150 minutos por semana de atividade moderada (caminhada rápida, bicicleta, dança, hidroginástica), por exemplo 30 minutos, 5 dias por semana.
- Exercícios de força (musculação, elástico, peso do corpo) 2 vezes por semana.
- Começar devagar e aumentar aos poucos; qualquer movimento é melhor que nenhum.
- Intensidade moderada: dá para conversar, mas não para cantar.
- Beber água, usar roupas leves e calçado confortável; evitar os horários mais quentes.
- Interromper e procurar atendimento se dor no peito, falta de ar desproporcional, tontura ou palpitação.`
    },
    {
      shortcut: "/alimentacao",
      label: "Alimentação saudável e perda de peso (paciente)",
      folder: CPT,
      text:
`ALIMENTAÇÃO SAUDÁVEL E CONTROLE DO PESO

- Montar o prato: metade de verduras e legumes, 1/4 de proteína (carne magra, frango, peixe, ovos, feijão) e 1/4 de arroz, batata, mandioca ou massa.
- Fazer 3 refeições principais e, se precisar, 1 a 2 lanches; evitar beliscar.
- Comer devagar, sentado, sem televisão ou celular.
- Trocar refrigerante e suco por água; reduzir açúcar, doces e farinha branca.
- Evitar ultraprocessados (biscoito recheado, salgadinho, embutidos, comida pronta congelada).
- Preferir frutas inteiras ao suco.
- Dormir bem: o sono ruim aumenta a fome.
- Perder de 5 a 10% do peso já traz grande benefício para pressão, açúcar e colesterol.`
    },
    {
      shortcut: "/emergencia",
      label: "Sinais de alarme — infarto, AVC e quando procurar emergência (paciente)",
      folder: CPT,
      text:
`PROCURE EMERGÊNCIA OU LIGUE 192 (SAMU) SE:
- Dor ou aperto no peito por mais de alguns minutos, que pode ir para o braço, pescoço ou costas, com suor frio ou falta de ar (possível infarto)
- Boca torta, fraqueza ou dormência de um lado do corpo, dificuldade para falar ou entender, perda súbita da visão (possível AVC — cada minuto conta)
- Falta de ar forte ou que piora rápido
- Desmaio
- Pior dor de cabeça da vida ou dor de cabeça súbita e muito forte
- Febre alta com manchas na pele, rigidez de nuca ou confusão
- Pressão muito alta (180/110 ou mais) com dor no peito, falta de ar, alteração da visão ou fraqueza

AVISE SEU MÉDICO E ANTECIPE O RETORNO SE:
- Pressão ou glicemia fora do habitual por vários dias
- Efeito colateral de algum remédio novo
- Perda de peso sem explicação`
    },
    {
      shortcut: "/antibiotico.uso",
      label: "Uso correto do antibiótico (paciente)",
      folder: CPT,
      text:
`COMO USAR O ANTIBIÓTICO CORRETAMENTE

- Tomar nos horários certos e pelo tempo indicado na receita, mesmo que melhore antes.
- Não guardar sobras nem dar o remédio para outra pessoa.
- Não tomar antibiótico por conta própria: gripe e resfriado são causados por vírus e não melhoram com antibiótico.
- Diarreia leve pode acontecer; beber bastante líquido.
- Suspender e procurar atendimento se manchas pelo corpo, coceira forte, inchaço no rosto ou nos lábios, falta de ar ou diarreia com sangue.
- Avisar se usa anticoncepcional, anticoagulante ou outros remédios de uso contínuo.`
    },

    // =========================================================================
    // 02. GASTROENTEROLOGIA & HEPATOLOGIA
    // =========================================================================
    {
      shortcut: "/gastro",
      label: "Anamnese Gastroenterológica Estruturada (Bristol + Sinais de Alarme)",
      folder: "02. Gastroenterologia & Hepatologia",
      text:
`ANAMNESE GASTROENTEROLÓGICA DIRECIONADA ({time: DD/MM/YYYY})

• Queixa Digestiva Principal: {formmenu: name=Sintoma Principal; default=Dispepsia / Epigastralgia / Plenitude pós-prandial; Pirose e Regurgitação ácida (DRGE); Alteração do hábito intestinal / Dor abdominal; Diarreia crônica / Distensão abdominal; Constipação intestinal crônica; Avaliação de Esteatose Hepática / Alteração de transaminases; Rastreamento de neoplasia digestiva}
• Tempo de evolução e características: {formparagraph: name=Detalhes da HDA; default=Sintomas iniciados há cerca de 3 meses, de caráter intermitente, exacerbados após refeições copiosas ou gordurosas.}
• Hábito Intestinal:
  - Frequência evacuatória: {formtext: name=Frequência Evacuatória; default=1x ao dia}
  - Consistência (Escala de Bristol): {formmenu: name=Escala de Bristol; default=Tipo 4 (Salsicha ou cobra, lisa e macia — Normal); Tipo 1 (Cíbalos duros e separados — Constipação grave); Tipo 2 (Forma de salsicha, mas grumosa — Constipação leve); Tipo 3 (Salsicha com fissuras na superfície — Normal); Tipo 5 (Pedaços macios com bordas definidas — Tendência diarreica); Tipo 6 (Pedaços aerados/pastosos — Diarreia leve); Tipo 7 (Totalmente líquida, sem pedaços sólidos — Diarreia líquida)}
  - Esforço evacuatório / sensação de evacuação incompleta: {formmenu: name=Disquezia; default=Nega; Presente}
• Fatores Alimentares e Medicamentosos:
  - Intolerâncias percebidas (lactose, glúten, FODMAPs): {formtext: name=Intolerâncias; default=Nega intolerâncias alimentares definidas}
  - Uso de AINEs / AAS / Corticoide / IBP prévio: {formtext: name=Uso de AINEs ou IBP; default=Nega uso recente de AINEs}
• Sinais de Alarme Digestivos: {formmenu: name=Sinais de Alarme; default=Ausentes (nega perda ponderal, disfagia, odinofagia, hematêmese, melena, enterorragia ou anemia); Presentes (ver descrição abaixo)}
{if: Sinais de Alarme != 'Ausentes (nega perda ponderal, disfagia, odinofagia, hematêmese, melena, enterorragia ou anemia)'}⚠️ ATENÇÃO — SINAIS DE ALARME PRESENTES: {formtext: name=Quais Sinais de Alarme; default=Perda ponderal involuntária / sangramento digestivo} -> Indicada investigação endoscópica prioritária.
{endif}• História Familiar Digestiva (Câncer Gástrico, CCR, DII, Doença Celíaca): {formtext: name=HF Digestiva; default=Nega história familiar de neoplasias do trato gastrointestinal em parentes de 1º grau}
• Endoscopias / Exames Prévios: {formtext: name=Exames Prévios; default=Não trouxe exames endoscópicos recentes}{cursor}`
    },
    tratamento("/drge", "DRGE — IBP 60 dias + procinético + antiácido (escolha IBP e procinético na janela)",
`Doença do refluxo gastroesofágico (DRGE). Pirose e regurgitação ≥ 2 vezes por semana, ou esofagite na EDA. Sintomas típicos sem alarme permitem tratamento empírico com IBP por 8 semanas. EDA se idade ≥ 40 anos, alarme (disfagia, perda de peso, anemia, vômitos, sangramento) ou falha do IBP. Refratária: manometria e impedanciopHmetria (/drge.ex). Após controle, reduzir para a menor dose eficaz ou uso sob demanda. Procinético padrão: bromoprida (risco extrapiramidal: evitar no idoso frágil e na doença de Parkinson). Domperidona alarga o QT: no máximo 7 dias (EMA) e evitar em cardiopata ou com claritromicina.`,
`Uso oral

{note}{formmenu: name=IBP; default=Dexlansoprazol 30 mg (Dexilant); Pantoprazol 40 mg (econômico)}{endnote}{if: IBP contains 'Pantoprazol'}1. Pantoprazol 40 mg (Pantozol, genérico) ........ 60 comprimidos
   Tomar 1 comprimido 30 minutos antes do café da manhã, por 60 dias.{else}1. Dexlansoprazol 30 mg (Dexilant) ........ 2 caixas com 30 cápsulas
   Tomar 1 cápsula pela manhã, em jejum, por 60 dias.{endif}

{note}{formmenu: name=Procinético; default=Bromoprida 10 mg; Domperidona 10 mg (máximo 7 dias)}{endnote}{if: Procinético contains 'Bromoprida'}2. Bromoprida 10 mg (Digesan, genérico) ........ 30 cápsulas
   Tomar 1 cápsula 15 minutos antes do jantar, por 30 dias.{else}2. Domperidona 10 mg (Motilium, genérico) ........ 1 caixa
   Tomar 1 comprimido 15 minutos antes do jantar, por no máximo 7 dias.{endif}

3. Hidróxido de alumínio + hidróxido de magnésio + simeticona, suspensão (Mylanta Plus, Simeco Plus) ........ 1 frasco
   Tomar 10 mL após as refeições e ao deitar, se azia.

Orientações:
- Elevar a cabeceira da cama 15 a 20 cm (calços sob os pés da cama).
- Jantar pelo menos 3 horas antes de deitar; refeições menores.
- Evitar café, álcool, chocolate, hortelã, frituras, refrigerante e cigarro.
- Perder peso se sobrepeso; evitar roupas apertadas na cintura.
- Retorno em 8 semanas.`),
    {
      shortcut: "/hpylori",
      label: "H. pylori — menu: escolha o esquema (quádrupla, tríplice ou resgate PAL)",
      folder: RX,
      text:
`{note}{formmenu: name=Esquema H. pylori; default=Quádrupla com bismuto (1ª linha); Tríplice padrão 14 dias; Resgate com levofloxacino (PAL)}{endnote}{if: Esquema H. pylori contains 'Quádrupla'}{import: /hp.quad}{elseif: Esquema H. pylori contains 'Tríplice'}{import: /hp.tripla}{else}{import: /hp.pal}{endif}`
    },
    {
      shortcut: "/sii",
      label: "SII — menu: escolha o subtipo (diarreia, constipação ou misto)",
      folder: RX,
      text:
`{note}{formmenu: name=Subtipo SII; default=SII com diarreia (SII-D); SII com constipação (SII-C); SII mista (SII-M)}{endnote}{if: Subtipo SII contains 'diarreia'}{import: /siid}{elseif: Subtipo SII contains 'constipação'}{import: /siic}{else}{import: /siim}{endif}`
    },
    {
      shortcut: "/fib4",
      label: "Calculadora de Esteatose Hepática (MASLD) & Índice FIB-4 Automático",
      folder: "02. Gastroenterologia & Hepatologia",
      text:
`AVALIAÇÃO DE DOENÇA HEPÁTICA ESTEATÓTICA ASSOCIADA À DISFUNÇÃO METABÓLICA (MASLD) & ESCORE FIB-4:

• Dados do Paciente:
  - Idade: {formtext: name=Idade; default=54} anos
  - AST (TGO): {formtext: name=AST (U/L); default=32} U/L
  - ALT (TGP): {formtext: name=ALT (U/L); default=40} U/L
  - Plaquetas: {formtext: name=Plaquetas (mil/mm³); default=210} mil/mm³
  - Grau de Esteatose ao Ultrassom: {formmenu: name=Grau USG; default=Esteatose Hepática Grau I (Leve); Esteatose Hepática Grau II (Moderada); Esteatose Hepática Grau III (Acentuada)}

• ESTRATIFICAÇÃO NÃO-INVASIVA DE FIBROSE HEPÁTICA (FIB-4):
  - Escore FIB-4 Calculado: {=fib4(Idade, AST (U/L), ALT (U/L), Plaquetas (mil/mm³))}
  - Interpretação Clínica: {=riscoFib4(Idade, AST (U/L), ALT (U/L), Plaquetas (mil/mm³))}

• CONDUTA TERAPÊUTICA:
  1. Meta de redução ponderal de 7% a 10% do peso corporal atual;
  2. Dieta padrão Mediterrâneo, suspensão de bebidas alcoólicas e de frutose industrializada/ultraprocessados;
  3. Exercício físico aeróbico + resistido (mínimo de 150–180 min/semana);
  4. Controle rigoroso dos fatores cardiometabólicos associados (glicemia/resistência insulínica, perfil lipídico e PA).{formtoggle: name=Solicitar Elastografia Hepática Transitória / ARFI; default=no}
  5. Solicito Elastografia Hepática para estadiamento complementar de fibrose.{endformtoggle}{cursor}`
    },
    {
      shortcut: "/meld",
      label: "Calculadora de Escore MELD-Na & Estadiamento de Cirrose (Child-Pugh)",
      folder: "02. Gastroenterologia & Hepatologia",
      text:
`AVALIAÇÃO DE HEPATOPATIA CRÔNICA / CIRROSE HEPÁTICA:

• Etiologia da Hepatopatia: {formtext: name=Etiologia; default=MASLD / Etilismo / Hepatite Viral}
• Classificação de Child-Pugh: {formmenu: name=Child-Pugh; default=Child-Pugh A (5-6 pontos — Compensada); Child-Pugh B (7-9 pontos — Comprometimento funcional significativo); Child-Pugh C (10-15 pontos — Descompensada)}
• Parâmetros Laboratoriais:
  - Bilirrubina Total: {formtext: name=Bilirrubina Total (mg/dL); default=1.4} mg/dL
  - INR: {formtext: name=INR; default=1.2}
  - Creatinina: {formtext: name=Creatinina (mg/dL); default=1.0} mg/dL
  - Sódio Sérico: {formtext: name=Sódio (mEq/L); default=136} mEq/L
• ESCORE MELD-Na CALCULADO: {=meld(Bilirrubina Total (mg/dL), INR, Creatinina (mg/dL), Sódio (mEq/L))} pontos

• Rastreamento e Profilaxias:
  - EDA (Varizes esofagogástricas): {formtext: name=Status EDA/Varizes; default=Sem varizes / Em profilaxia com Carvedilol ou Propranolol}
  - Rastreamento de CHC (USG + Alfa-fetoproteína a cada 6 meses): {formtext: name=Rastreio CHC; default=Solicitado hoje}{cursor}`
    },
    {
      shortcut: "/prep-eda",
      label: "Orientações de Preparo para Endoscopia Digestiva Alta (EDA)",
      folder: PT,
      text:
`ORIENTAÇÕES DE PREPARO PARA ENDOSCOPIA DIGESTIVA ALTA (EDA)

1. JEJUM:
• Jejum absoluto de alimentos sólidos e pastosos por no mínimo 8 (oito) horas antes do exame;
• Água pura (sem gás) em pequenos goles é permitida até 4 (quatro) horas antes do exame. Nas últimas 4 horas, jejum total inclusive de água.

2. MEDICAÇÕES DE USO CONTÍNUO:
• Medicações para pressão arterial ou coração devem ser tomadas no horário habitual com apenas um pequeno gole de água;
• Medicamentos para diabetes (insulina ou hipoglicemiantes orais): NÃO tomar na manhã do exame enquanto estiver em jejum;
• ⚠️ ATENÇÃO (Canetas / Análogos de GLP-1 — Ozempic®, Wegovy®, Saxenda®, Rybelsus®, Mounjaro®): informar à equipe e suspender conforme orientação médica prévia devido ao retardo do esvaziamento gástrico;
• Anticoagulantes / Antiagregantes (Marevan, Xarelto, Eliquis, Pradaxa, Clopidogrel): seguir rigorosamente o prazo de suspensão orientado em consulta caso haja previsão de biópsias ou polipectomia.

3. NO DIA DO EXAME:
• É OBRIGATÓRIO comparecer com um acompanhante maior de 18 anos (devido à sedação, não é permitido dirigir, pilotar ou trabalhar operando máquinas no restante do dia);
• Trazer pedido médico, documento com foto, carteirinha do convênio e laudos de endoscopias anteriores.{cursor}`
    },
    {
      shortcut: "/prep-colono",
      label: "Orientações de Preparo para Colonoscopia",
      folder: PT,
      text:
`ORIENTAÇÕES DE PREPARO PARA COLONOSCOPIA

1. NOS 3 DIAS ANTERIORES AO EXAME:
• Suspender alimentos com sementes, cascas, grãos integrais (chia, linhaça, aveia, milho, pipoca, tomate com semente, kiwi, uva, goiaba), folhas verdes cruas e suplementos de ferro oral.

2. NA VÉSPERA DO EXAME (DIETA LEVE SEM RESÍDUOS):
• Permitidos: arroz branco, macarrão sem molho vermelho, batata cozida, caldo coado de frango ou carne, peito de frango ou peixe grelhado, torrada branca, biscoito água e sal, gelatina clara (amarela ou abacaxi — NÃO usar gelatina vermelha ou roxa), água de coco, isotônicos claros e chás claros;
• PROIBIDOS: leite e derivados, carnes vermelhas, verduras, frutas com bagaço, feijão, bebidas escuras ou alcoólicas;
• Tomar {formtext: name=Laxante de Véspera; default=2 comprimidos de Bisacodil (Dulcolax) às 16h e às 20h + Simeticona 75mg/mL (40 gotas de 8/8h)}.

3. SOLUÇÃO DE LIMPEZA DO CÓLON (CONFORME HORÁRIO DO EXAME):
• Preparo principal: {formmenu: name=Solução de Preparo; default=Manitol a 10% (500 mL de Manitol 20% + 500 mL de água de coco ou suco de limão coado gelado) + 40 gotas de Simeticona, ingerindo 1 copo a cada 10–15 min em 1h30; Macrogol / Polietilenoglicol (Muvinlax — 20 sachês diluídos em 1,5 L de água ou suco claro gelado) + 40 gotas de Simeticona, ingerindo em até 2 horas; Picossulfato de Sódio + Óxido de Magnésio (Picoprep — 2 sachês conforme protocolo fracionado com 2 L de líquidos claros)};
• Caminhar dentro de casa durante a tomada do preparo para auxiliar o trânsito intestinal até que as evacuações fiquem líquidas e claras (aspecto de urina clara).

4. CUIDADOS IMPORTANTES:
• Suspender análogos de GLP-1 (Ozempic®, Wegovy®, Mounjaro®) e anticoagulantes pelo período orientado em consulta;
• Comparecer OBRIGATORIAMENTE com acompanhante maior de 18 anos.{cursor}`
    },
    {
      shortcut: "/laudo-eda",
      label: "Registro Rápido de Resultado de EDA / Colonoscopia no Prontuário",
      folder: "02. Gastroenterologia & Hepatologia",
      text:
`REGISTRO DE EXAMES ENDOSCÓPICOS TRAZIDOS:

• ENDOSCOPIA DIGESTIVA ALTA ({formtext: name=Data da EDA; default=Recente}):
  - Esôfago: {formmenu: name=Esôfago; default=Calibre, distensibilidade e mucosa normais.; Esofagite erosiva Grau A de Los Angeles.; Esofagite erosiva Grau B de Los Angeles.; Hérnia hiatal por deslizamento de pequeno porte.}
  - Estômago: {formmenu: name=Estômago; default=Gastrite enantematosa antral leve.; Mucosa gástrica de aspecto endoscópico normal.; Gastrite erosiva plana antral moderada.; Pangastrite enantematosa / atrófica.}
  - Duodeno: {formmenu: name=Duodeno; default=Bulbo e 2ª porção duodenal sem alterações.; Duodenite enantematosa leve.; Úlcera bulbar cicatrizada (S2 de Sakita).}
  - Pesquisa de H. pylori (Urease / Histopatológico): {formmenu: name=H. pylori; default=Negativo (-); Positivo (+); Aguardando anatomopatológico}
{formtoggle: name=Registrar também Colonoscopia; default=no}
• COLONOSCOPIA ({formtext: name=Data da Colono; default=Recente}):
  - Qualidade do Preparo (Escala de Boston): {formtext: name=Boston; default=9/9 (3+3+3)}
  - Achados: {formtext: name=Achados Colonoscopia; default=Exame até íleo terminal/ceco sem lesões mucosas. Doença diverticular dos cólons não complicada.}
  - Polipectomia / Histopatológico: {formtext: name=Anatomopatológico Colono; default=Sem pólipos / Adenoma tubular com displasia de baixo grau ressecado com margens livres}
  - Próxima colonoscopia de vigilância recomendada em: {formmenu: name=Vigilância Colono; default=10 anos; 5 anos; 3 anos; 1 ano}{endformtoggle}{cursor}`
    },
    {
      shortcut: "/exames-gastro",
      label: "Solicitação de Exames — Painel Gastroenterologia & Hepatologia",
      folder: "02. Gastroenterologia & Hepatologia",
      text:
`SOLICITAÇÃO DE EXAMES — GASTROENTEROLOGIA E HEPATOLOGIA:

1. Hemograma completo e Plaquetas
2. TGO (AST), TGP (ALT), Fosfatase Alcalina (FA) e Gama-GT (GGT)
3. Bilirrubina total e frações, Proteínas totais e frações (Albumina/Globulina) e TAP com INR
4. Glicemia de jejum, HbA1c, Insulina basal (HOMA-IR) e Perfil Lipídico completo
5. Ferro sérico, Ferritina, Índice de Saturação de Transferrina, Vitamina B12, Ácido Fólico e Vitamina D
6. Ureia, Creatinina, TSH e T4 livre{formtoggle: name=Incluir Sorologias Hepatites Virais; default=yes}
7. HBsAg, Anti-HBc total, Anti-HBs e Anti-HCV{endformtoggle}{formtoggle: name=Incluir Investigação de Doença Celíaca; default=no}
8. Anti-transglutaminase tecidual IgA (anti-tTG IgA) e Dosagem de IgA sérica total{endformtoggle}{formtoggle: name=Incluir Investigação de Diarreia Crônica / DII; default=no}
9. Calprotectina Fecal Quantitativa, Proteína C Reativa (PCR), VHS, EPF (3 amostras) e Elastase Pancreática Fecal{endformtoggle}{formtoggle: name=Incluir Ultrassonografia de Abdome Total; default=yes}
• Ultrassonografia de Abdome Total{endformtoggle}{cursor}`
    },

    // =========================================================================
    // 02.1. GASTRO · PEDIDOS DE EXAMES (um pedido pronto por condição — insere na hora, sem janela)
    // Convenção: /condicao.ex = exames · /condicao = tratamento · /condicao + espaço quando houver as duas
    // =========================================================================
    exame("/sibo.ex", "SIBO (hidrogênio) — teste respiratório + laboratório · K63.8",
`Solicito:

Teste respiratório de hidrogênio e metano expirados com lactulose
Hemograma completo
Vitamina B12
Ácido fólico
Ferritina
Vitamina D (25-OH)
Albumina
TSH e T4 livre
Glicemia de jejum e hemoglobina glicada
Anti-transglutaminase IgA e IgA total

Hipótese diagnóstica: supercrescimento bacteriano do intestino delgado (K63.8)

Preparo do teste respiratório: sem antibióticos por 4 semanas; sem procinéticos e laxantes por 1 semana; dieta pobre em fermentáveis na véspera; jejum de 12 h; não fumar nem fazer exercício no dia. Confirmar se o laboratório dosa metano, pois muitos dosam só hidrogênio.`),

    exame("/imo.ex", "IMO (metano) — teste respiratório com metano + laboratório · K63.8 / K59.0",
`Solicito:

Teste respiratório de hidrogênio e metano expirados com lactulose (com dosagem de metano)
Hemograma completo
TSH e T4 livre
Cálcio total
Potássio e magnésio
Glicemia de jejum
Ferritina
Vitamina B12
Anti-transglutaminase IgA e IgA total

Hipótese diagnóstica: supercrescimento intestinal de metanogênicos com constipação (K63.8 / K59.0)

Preparo do teste respiratório: sem antibióticos por 4 semanas; sem procinéticos e laxantes por 1 semana; dieta pobre em fermentáveis na véspera; jejum de 12 h; não fumar nem fazer exercício no dia. Confirmar antes que o laboratório dosa metano: sem metano o exame não diagnostica IMO. Critério: metano ≥ 10 ppm em qualquer momento.`),

    exame("/siid.ex", "SII com diarreia — exames de exclusão (calprotectina, celíaca, Giardia) · K58.0",
`Solicito:

Hemograma completo
PCR (proteína C reativa)
VHS
Anti-transglutaminase IgA e IgA total
TSH e T4 livre
Ferritina
Vitamina B12
Sódio, potássio e magnésio
Glicemia de jejum
Creatinina
Calprotectina fecal
Parasitológico de fezes (3 amostras)
Pesquisa de antígeno de Giardia lamblia nas fezes

Hipótese diagnóstica: síndrome do intestino irritável com diarreia (K58.0)

Observação: colonoscopia se idade ≥ 45 anos, calprotectina elevada, sangue nas fezes, anemia, perda de peso ou história familiar de câncer colorretal/DII.`),

    exame("/siic.ex", "SII com constipação — exames de exclusão · K58.9",
`Solicito:

Hemograma completo
PCR (proteína C reativa)
TSH e T4 livre
Cálcio total
Potássio e magnésio
Glicemia de jejum
Creatinina
Ferritina
Anti-transglutaminase IgA e IgA total
Parasitológico de fezes (3 amostras)

Hipótese diagnóstica: síndrome do intestino irritável com constipação (K58.9)

Observação: colonoscopia se idade ≥ 45 anos, sangue nas fezes, anemia, perda de peso, início recente após 50 anos ou história familiar de câncer colorretal. Manometria anorretal se suspeita de dissinergia evacuatória.`),

    exame("/siim.ex", "SII mista — exames de exclusão · K58.9",
`Solicito:

Hemograma completo
PCR (proteína C reativa)
VHS
Anti-transglutaminase IgA e IgA total
TSH e T4 livre
Cálcio total
Ferritina
Vitamina B12
Sódio, potássio e magnésio
Glicemia de jejum
Creatinina
Calprotectina fecal
Parasitológico de fezes (3 amostras)
Pesquisa de antígeno de Giardia lamblia nas fezes

Hipótese diagnóstica: síndrome do intestino irritável com hábito misto (K58.9)

Observação: colonoscopia se idade ≥ 45 anos, calprotectina elevada, sangue nas fezes, anemia, perda de peso ou história familiar de câncer colorretal/DII.`),

    exame("/constip.ex", "Constipação funcional — exames · K59.0",
`Solicito:

Hemograma completo
TSH e T4 livre
Cálcio total
Potássio e magnésio
Glicemia de jejum e hemoglobina glicada
Creatinina
Ferritina
Anti-transglutaminase IgA e IgA total

Hipótese diagnóstica: constipação intestinal funcional (K59.0)

Observação: colonoscopia se idade ≥ 45 anos, sangue nas fezes, anemia, perda de peso, início recente após 50 anos ou história familiar de câncer colorretal. Manometria anorretal e/ou defecografia se esforço evacuatório, evacuação incompleta ou manobras manuais. Rever medicações constipantes.`),

    exame("/diarreia.ex", "Diarreia crônica — investigação ampla (fezes, má absorção, C. difficile) · K52.9",
`Solicito:

Hemograma completo
PCR (proteína C reativa)
VHS
Sódio, potássio, magnésio e cálcio
Albumina e proteínas totais
Creatinina e ureia
Glicemia de jejum e hemoglobina glicada
TSH e T4 livre
Ferritina, vitamina B12 e ácido fólico
Vitamina D (25-OH)
Anti-transglutaminase IgA e IgA total
Anti-HIV 1 e 2 (mediante consentimento do paciente)
Calprotectina fecal
Parasitológico de fezes (3 amostras)
Pesquisa de antígeno de Giardia lamblia nas fezes
Coprocultura
Pesquisa de leucócitos nas fezes
Pesquisa de toxinas A e B de Clostridioides difficile (se antibiótico nos últimos 3 meses ou internação)
Elastase pancreática fecal
Pesquisa de gordura fecal (Sudan III)

Hipótese diagnóstica: diarreia crônica (K52.9)

Observação: colonoscopia com biópsias seriadas (inclusive para colite microscópica) se calprotectina elevada, sangue nas fezes, anemia, perda de peso, diarreia noturna, idade ≥ 45 anos ou exames iniciais sem causa.`),

    exame("/dab.ex", "Diarreia por ácidos biliares — exames · K90.8",
`Solicito:

Hemograma completo
PCR (proteína C reativa)
Sódio, potássio e magnésio
Vitamina B12
Vitamina D (25-OH)
Albumina
TSH e T4 livre
Anti-transglutaminase IgA e IgA total
Calprotectina fecal
Pesquisa de gordura fecal (Sudan III)
Elastase pancreática fecal
Parasitológico de fezes (3 amostras)

Hipótese diagnóstica: diarreia por má absorção de ácidos biliares (K90.8)

Observação: não há teste específico de rotina no Brasil (SeHCAT); confirmar por prova terapêutica com colestiramina. Colonoscopia com biópsia de íleo terminal se suspeita de doença de Crohn.`),

    exame("/estufa.ex", "Distensão e estufamento funcional — testes respiratórios + laboratório · R14",
`Solicito:

Teste respiratório de hidrogênio e metano expirados com lactulose
Teste respiratório de hidrogênio expirado com lactose
Hemograma completo
Ferritina
Vitamina B12
TSH e T4 livre
Glicemia de jejum
Anti-transglutaminase IgA e IgA total
Parasitológico de fezes (3 amostras)
Pesquisa de antígeno de Giardia lamblia nas fezes

Hipótese diagnóstica: distensão abdominal funcional (R14)

Observação: ultrassonografia de abdome total se distensão persistente, assimétrica ou com massa palpável. Mulher com distensão progressiva: incluir ultrassonografia pélvica.`),

    exame("/lactose.ex", "Intolerância à lactose — teste respiratório com lactose · E73.9",
`Solicito:

Teste respiratório de hidrogênio expirado com lactose
Anti-transglutaminase IgA e IgA total
Hemograma completo
Vitamina D (25-OH)
Cálcio total

Hipótese diagnóstica: intolerância à lactose (E73.9)

Observação: a curva glicêmica com lactose é alternativa onde o teste respiratório não estiver disponível. Intolerância à lactose de início recente no adulto pode ser secundária (celíaca, giardíase, SIBO, gastroenterite).`),

    exame("/dispepsia.ex", "Dispepsia funcional — EDA com biópsias + laboratório · K30",
`Solicito:

Endoscopia digestiva alta com biópsias (pesquisa de Helicobacter pylori em antro e corpo)
Hemograma completo
Ferritina
Vitamina B12
Glicemia de jejum
TSH
Creatinina

Hipótese diagnóstica: dispepsia funcional (K30)

Observação: se não houver indicação de EDA (< 40 anos, sem alarme), solicitar teste respiratório para Helicobacter pylori (ureia marcada com carbono 13) ou pesquisa de antígeno de H. pylori nas fezes. Suspender IBP 14 dias antes. Ultrassonografia de abdome superior se dor em hipocôndrio direito.`),

    exame("/hp.ex", "H. pylori — diagnóstico não invasivo (teste respiratório ou antígeno fecal) · B96.8",
`Solicito:

Teste respiratório para Helicobacter pylori (ureia marcada com carbono 13)

OU

Pesquisa de Helicobacter pylori, antígeno nas fezes

Hipótese diagnóstica: infecção por Helicobacter pylori (B96.8) / dispepsia (K30)

Preparo: suspender IBP (omeprazol, pantoprazol, esomeprazol, dexlansoprazol) por 14 dias; suspender antibióticos e bismuto por 4 semanas. Antiácido comum (Mylanta, Gaviscon) pode ser usado até a véspera. Jejum de 6 horas para o teste respiratório.`),

    exame("/hp.sorologia", "H. pylori — sorologia IgG (só quando não der para suspender IBP) · B96.8",
`Solicito:

Anticorpos IgG anti-Helicobacter pylori, soro

Hipótese diagnóstica: infecção por Helicobacter pylori (B96.8)

Observação: sorologia indica contato prévio e não diferencia infecção ativa de passada. Usar apenas quando não for possível suspender o IBP, em sangramento digestivo recente ou atrofia gástrica extensa. Não serve para controle de cura.`),

    exame("/hp.cura", "H. pylori — controle de erradicação (4 semanas após antibiótico) · B96.8",
`Solicito:

Teste respiratório para Helicobacter pylori (ureia marcada com carbono 13)

OU

Pesquisa de Helicobacter pylori, antígeno nas fezes

Indicação: controle de erradicação do Helicobacter pylori após tratamento (B96.8)

Preparo: realizar 4 semanas ou mais após o término dos antibióticos, com IBP suspenso por 14 dias antes do exame. Jejum de 6 horas para o teste respiratório.`),

    exame("/eda.ex", "Endoscopia digestiva alta com biópsias + preparo · K30 / K21.9",
`Solicito:

Endoscopia digestiva alta com sedação
Biópsia gástrica (antro e corpo) para pesquisa de Helicobacter pylori e estudo histopatológico
Teste rápido da urease

Hipótese diagnóstica: dispepsia (K30) / doença do refluxo gastroesofágico (K21.9)

Preparo: jejum absoluto de 8 horas (inclusive água nas últimas 4 horas); vir com acompanhante maior de idade; não dirigir no dia. Suspender IBP 14 dias antes se o objetivo incluir pesquisa de H. pylori e se clinicamente possível. Informar uso de anticoagulante, antiagregante, insulina ou caneta para emagrecer/diabetes (semaglutida, tirzepatida, liraglutida), que pode exigir suspensão prévia.`),

    {
      shortcut: "/colono.ex",
      label: "Colonoscopia diagnóstica + preparo (escolha a hipótese na janela) · K59.9 / K62.5 / Z12.1",
      folder: EX,
      text:
`Solicito:

Colonoscopia com sedação, com ileoscopia e biópsias conforme achados
Polipectomia, se necessário

Hipótese diagnóstica: {formmenu: name=Hipótese diagnóstica; default=alteração do hábito intestinal (K59.9); sangramento retal (K62.5); rastreio de neoplasia colorretal (Z12.1); anemia ferropriva a esclarecer (D50.9); diarreia crônica (K52.9); vigilância pós-polipectomia (Z86.0)}

Preparo: dieta sem resíduos (sem folhas, grãos, sementes, frutas com casca) por 2 dias; dieta líquida sem corantes vermelhos na véspera; laxativo conforme protocolo do serviço; jejum de 8 horas; acompanhante maior de idade. Informar uso de anticoagulante, antiagregante, ferro, insulina ou caneta para emagrecer/diabetes (semaglutida, tirzepatida, liraglutida).`
    },

    exame("/rastreio.ccr", "Rastreio de câncer colorretal ≥ 45 anos (FIT ou colonoscopia) · Z12.1",
`Solicito:

Pesquisa de sangue oculto nas fezes, método imunoquímico (FIT)

OU

Colonoscopia com sedação

Indicação: rastreamento de câncer colorretal em paciente assintomático com 45 anos ou mais (Z12.1)

Observação: FIT anual ou colonoscopia a cada 10 anos se normal. FIT positivo exige colonoscopia. Parente de 1º grau com câncer colorretal ou adenoma avançado: colonoscopia a partir dos 40 anos ou 10 anos antes da idade do caso índice, a cada 5 anos.`),

    exame("/drge.ex", "DRGE refratária — manometria + impedanciopHmetria · K21.9",
`Solicito:

Manometria esofágica de alta resolução
ImpedanciopHmetria esofágica de 24 horas (ou pHmetria esofágica de 24 horas)

Hipótese diagnóstica: doença do refluxo gastroesofágico refratária / sintomas extraesofágicos (K21.9)

Indicação: sintomas persistentes apesar de IBP em dose plena por 8 semanas, EDA sem esofagite erosiva, sintomas atípicos (tosse, rouquidão, pigarro) ou avaliação pré-operatória de fundoplicatura.

Preparo: EDA prévia; suspender IBP 7 dias, bloqueador H2 3 dias e procinéticos 2 dias antes da pHmetria (exame off-therapy). Jejum de 6 horas. A manometria é feita antes, para localizar o esfíncter esofágico inferior.`),

    exame("/disfagia.ex", "Disfagia — EDA com biópsias esofágicas, esofagograma, manometria · R13",
`Solicito:

Endoscopia digestiva alta com sedação, com biópsias esofágicas (esôfago proximal e distal, pesquisa de esofagite eosinofílica)
Esofagograma (radiografia contrastada de esôfago, estômago e duodeno)
Manometria esofágica de alta resolução (se EDA sem lesão obstrutiva)

Hipótese diagnóstica: disfagia (R13)

Observação: disfagia progressiva, para sólidos, com perda de peso ou em idoso exige EDA prioritária. Suspeita de acalasia: manometria e esofagograma. Disfagia orofaríngea (engasgo, tosse ao engolir): avaliação fonoaudiológica e videodeglutograma.`),

    exame("/figado.ex", "Enzimas hepáticas alteradas — painel hepático + sorologias + USG · R74.0 / K76.0",
`Solicito:

TGO (AST) e TGP (ALT)
Gama-GT
Fosfatase alcalina
Bilirrubinas total e frações
Albumina
Tempo de protrombina (TP/INR)
Hemograma completo com plaquetas
Glicemia de jejum e hemoglobina glicada
Colesterol total e frações, triglicerídeos
Ferritina, ferro sérico e saturação de transferrina
TSH
HBsAg
Anti-HBc total
Anti-HCV
Ultrassonografia de abdome total

Hipótese diagnóstica: alteração de enzimas hepáticas (R74.0) / esteatose hepática (K76.0)

Observação: calcular FIB-4 (idade, AST, ALT, plaquetas). FIB-4 ≥ 1,3: solicitar elastografia hepática. Ferritina alta com saturação de transferrina > 45%: investigar hemocromatose.`),

    exame("/esteatose.ex", "Esteatose (MASLD) — perfil metabólico + USG + elastografia se FIB-4 alto · K76.0",
`Solicito:

TGO (AST) e TGP (ALT)
Gama-GT
Hemograma completo com plaquetas
Albumina
Glicemia de jejum, hemoglobina glicada e insulina de jejum
Colesterol total e frações, triglicerídeos
Ácido úrico
Ferritina
TSH
HBsAg e anti-HCV
Ultrassonografia de abdome total
Elastografia hepática transitória (FibroScan), se FIB-4 ≥ 1,3

Hipótese diagnóstica: doença hepática esteatótica associada à disfunção metabólica, MASLD (K76.0)

Observação: seguimento por enzimas hepáticas, perfil metabólico e FIB-4 a cada 6 a 12 meses; ultrassonografia seriada não mede resposta. Avaliar consumo de álcool.`),

    exame("/hepatites.ex", "Sorologias de hepatites virais (rastreio) · Z11.5",
`Solicito:

HBsAg
Anti-HBs
Anti-HBc total
Anti-HCV
Anti-HAV IgG
Anti-HIV 1 e 2 (mediante consentimento do paciente)
VDRL
TGO (AST) e TGP (ALT)

Hipótese diagnóstica: rastreamento de hepatites virais (Z11.5)

Observação: anti-HCV reagente → HCV-RNA quantitativo. HBsAg reagente → HBeAg, anti-HBe e HBV-DNA quantitativo. Anti-HBs negativo e HBsAg negativo: indicar vacina contra hepatite B.`),

    exame("/cirrose.ex", "Seguimento de cirrose — laboratório, alfafetoproteína, USG Doppler, EDA · K74.6",
`Solicito:

Hemograma completo com plaquetas
TGO (AST) e TGP (ALT)
Gama-GT e fosfatase alcalina
Bilirrubinas total e frações
Albumina
Tempo de protrombina (TP/INR)
Creatinina, ureia, sódio e potássio
Alfafetoproteína
Ultrassonografia de abdome total com Doppler do sistema porta
Endoscopia digestiva alta com sedação (rastreio de varizes esofágicas)

Hipótese diagnóstica: cirrose hepática (K74.6)

Observação: ultrassonografia e alfafetoproteína a cada 6 meses para rastreio de carcinoma hepatocelular. Calcular Child-Pugh e MELD a cada consulta (atalho /meld).`),

    exame("/vesicula.ex", "Vesícula e vias biliares — USG abdome superior + enzimas · K80.2 / R10.1",
`Solicito:

Ultrassonografia de abdome superior
Hemograma completo
TGO (AST) e TGP (ALT)
Gama-GT e fosfatase alcalina
Bilirrubinas total e frações
Amilase e lipase

Hipótese diagnóstica: colelitíase (K80.2) / dor em hipocôndrio direito (R10.1)

Preparo da ultrassonografia: jejum de 8 horas.

Observação: colestase ou dilatação de vias biliares → colangiorressonância. Dor intensa, febre ou icterícia: avaliação em emergência.`),

    exame("/pancreas.ex", "Pâncreas e insuficiência exócrina — elastase fecal + TC · K86.1",
`Solicito:

Amilase e lipase
Elastase pancreática fecal
Glicemia de jejum e hemoglobina glicada
Cálcio total
Triglicerídeos
TGO, TGP, gama-GT, fosfatase alcalina e bilirrubinas
Vitamina D (25-OH) e vitamina B12
Tomografia computadorizada de abdome com contraste

Hipótese diagnóstica: insuficiência pancreática exócrina / pancreatite crônica (K86.1)

Observação: elastase fecal < 200 µg/g sugere insuficiência exócrina (< 100 µg/g, grave). Ressonância com colangiorressonância se tomografia inconclusiva.`),

    exame("/celiaca.ex", "Doença celíaca — anti-tTG IgA, IgA total, antiendomísio · K90.0",
`Solicito:

Anti-transglutaminase tecidual IgA
IgA total
Anti-endomísio IgA
Hemograma completo
Ferritina
Vitamina B12 e ácido fólico
Vitamina D (25-OH)
TGO (AST) e TGP (ALT)

Hipótese diagnóstica: doença celíaca (K90.0)

Observação: manter dieta com glúten até a coleta e a biópsia. IgA total baixa: dosar anti-transglutaminase IgG ou antigliadina deaminada IgG. Sorologia positiva → EDA com 4 a 6 biópsias de duodeno (incluindo bulbo).`),

    exame("/dii.ex", "Doença inflamatória intestinal — calprotectina + colonoscopia com biópsias · K50.9 / K51.9",
`Solicito:

Hemograma completo
PCR (proteína C reativa) e VHS
Calprotectina fecal
Ferritina, ferro sérico e saturação de transferrina
Vitamina B12 e ácido fólico
Vitamina D (25-OH)
Albumina
TGO, TGP, gama-GT e fosfatase alcalina
Creatinina
Parasitológico de fezes (3 amostras)
Pesquisa de toxinas A e B de Clostridioides difficile
Colonoscopia com sedação, com ileoscopia e biópsias seriadas

Hipótese diagnóstica: doença inflamatória intestinal a esclarecer (K50.9 / K51.9)

Observação: suspeita de Crohn de delgado → enterorressonância. Antes de imunossupressor ou imunobiológico: PPD ou IGRA, radiografia de tórax, HBsAg, anti-HBc, anti-HCV, anti-HIV e sorologia para varicela.`),

    exame("/anemia.gi", "Anemia ferropriva — investigação digestiva (EDA + colonoscopia) · D50.9",
`Solicito:

Hemograma completo com reticulócitos
Ferritina
Ferro sérico, transferrina e saturação de transferrina
Vitamina B12 e ácido fólico
PCR (proteína C reativa)
Anti-transglutaminase IgA e IgA total
Pesquisa de sangue oculto nas fezes, método imunoquímico
Endoscopia digestiva alta com sedação e biópsias (gástricas e duodenais)
Colonoscopia com sedação

Hipótese diagnóstica: anemia ferropriva a esclarecer (D50.9)

Observação: anemia ferropriva em homem ou mulher pós-menopausa exige EDA e colonoscopia. EDA e colonoscopia normais com anemia persistente → cápsula endoscópica.`),

    exame("/proctologia.ex", "Hemorroida, fissura e sangramento retal — retossigmoidoscopia/anuscopia · K64.9 / K60.2 / K62.5",
`Solicito:

Hemograma completo
Retossigmoidoscopia flexível (ou colonoscopia se 45 anos ou mais ou sinais de alarme)
Avaliação proctológica com anuscopia

Hipótese diagnóstica: doença hemorroidária (K64.9) / fissura anal (K60.2) / sangramento retal (K62.5)

Observação: sangue vivo em paciente com 45 anos ou mais, anemia, mudança do hábito intestinal ou história familiar de câncer colorretal → colonoscopia.`),

    exame("/parasitose.ex", "Parasitose intestinal — parasitológico + Baermann-Moraes · B82.9",
`Solicito:

Parasitológico de fezes (3 amostras em dias alternados)
Pesquisa de antígeno de Giardia lamblia nas fezes
Pesquisa de Strongyloides stercoralis (método de Baermann-Moraes)
Hemograma completo (eosinófilos)

Hipótese diagnóstica: parasitose intestinal (B82.9)

Observação: eosinofilia com parasitológico negativo → pesquisar estrongiloidíase antes de corticoide ou imunossupressor.`),

    // =========================================================================
    // 02.2. GASTRO · TRATAMENTOS (abre uma janela rápida: Enter insere a receita;
    // marque "Incluir resumo clínico" para levar também o resumo ao prontuário)
    // Doses para adulto. Idoso: checar Beers, QT e função renal antes de colar.
    // =========================================================================
    tratamento("/sibo", "SIBO por hidrogênio — rifaximina 14 dias (1ª linha)",
`Supercrescimento bacteriano do intestino delgado (SIBO). Excesso de bactérias no delgado causa distensão, flatulência, dor e diarreia, com possível má absorção (B12, ferro, vitaminas lipossolúveis). Diagnóstico pelo teste respiratório com lactulose ou glicose (aumento de H2 ≥ 20 ppm em até 90 min). Tratar a causa predisponente (IBP crônico, hipomotilidade, cirurgia prévia, diabetes, hipotireoidismo). Recidiva em até 40% em 9 meses.`,
`Uso oral

1. Rifaximina 550 mg (Xifaxan ou genérico) ........ 42 comprimidos
   Tomar 1 comprimido de 8 em 8 horas, por 14 dias.

2. Probiótico 20 bilhões UFC ........ 30 doses
   Tomar 1 dose ao dia, iniciar após o término do antibiótico, por 30 dias.

3. Simeticona 125 mg (Luftal Max, genérico) ........ 1 caixa
   Tomar 1 cápsula até 3 vezes ao dia, se gases ou distensão.

Orientações:
- Dieta low FODMAP durante o tratamento e por 4 a 6 semanas depois, com reintrodução gradual.
- Intervalo de 4 horas entre as refeições, sem beliscar (favorece o complexo motor migratório).
- Evitar álcool. Rever necessidade de IBP e opioides.
- Retorno em 4 a 6 semanas para avaliar resposta.`),

    tratamento("/sibo.alt", "SIBO sem rifaximina (custo) — escolha 1 antibiótico na janela",
`SIBO com tratamento alternativo à rifaximina (custo ou indisponibilidade). Eficácia menor e mais efeitos sistêmicos. Esquema por 10 a 14 dias. Recidiva frequente: considerar ciclos rotativos. Ciprofloxacino: evitar em idosos com risco de tendinopatia, aneurisma de aorta ou QT longo.`,
`Uso oral

{note}{formmenu: name=Antibiótico; default=Amoxicilina + clavulanato; Metronidazol; Ciprofloxacino}{endnote}{if: Antibiótico contains 'Amoxicilina'}1. Amoxicilina 875 mg + clavulanato de potássio 125 mg (Clavulin BD, genérico) ........ 20 comprimidos
   Tomar 1 comprimido de 12 em 12 horas, por 10 dias.{elseif: Antibiótico contains 'Metronidazol'}1. Metronidazol 250 mg (Flagyl, genérico) ........ 30 comprimidos
   Tomar 1 comprimido de 8 em 8 horas, por 10 dias. Não ingerir álcool até 72 h após o término.{else}1. Ciprofloxacino 500 mg (Cipro, genérico) ........ 20 comprimidos
   Tomar 1 comprimido de 12 em 12 horas, por 10 dias.{endif}

2. Probiótico 20 bilhões UFC ........ 30 doses
   Tomar 1 dose ao dia, após o antibiótico, por 30 dias.

Orientações:
- Dieta low FODMAP por 4 a 6 semanas.{if: Antibiótico contains 'Cipro'}
- Suspender e avisar se dor ou inchaço em tendão, palpitações ou diarreia intensa.{endif}`),

    tratamento("/imo", "IMO (metano) — rifaximina + metronidazol 14 dias + macrogol",
`Supercrescimento intestinal de metanogênicos (IMO). Arqueias produtoras de metano (Methanobrevibacter smithii) lentificam o trânsito e causam constipação e distensão. Diagnóstico: metano ≥ 10 ppm em qualquer momento do teste respiratório. Tratamento combinado, pois a rifaximina isolada tem resposta baixa. Neomicina oral não é comercializada no Brasil; usa-se metronidazol em associação.`,
`Uso oral

1. Rifaximina 550 mg (Xifaxan ou genérico) ........ 42 comprimidos
   Tomar 1 comprimido de 8 em 8 horas, por 14 dias.

2. Metronidazol 250 mg (Flagyl, genérico) ........ 42 comprimidos
   Tomar 1 comprimido de 8 em 8 horas, por 14 dias. Não ingerir álcool até 72 h após o término.

3. Macrogol 3350 + eletrólitos (Muvinlax) ........ 1 caixa
   Diluir 1 sachê em 125 mL de água, 1 a 2 vezes ao dia, ajustar para fezes macias.

4. Probiótico 20 bilhões UFC ........ 30 doses
   Tomar 1 dose ao dia, após os antibióticos, por 30 dias.

Orientações:
- Dieta low FODMAP por 4 a 6 semanas.
- Hidratação de 2 litros/dia e atividade física.
- Retorno em 4 a 6 semanas.`),

    tratamento("/siid", "SII com diarreia — 1ª linha (pinavério, loperamida, hortelã-pimenta)",
`Síndrome do intestino irritável com predomínio de diarreia (SII-D), Roma IV: dor abdominal recorrente ≥ 1 dia/semana nos últimos 3 meses, associada à evacuação ou à mudança de frequência/forma das fezes, com > 25% das evacuações Bristol 6-7. Início ≥ 6 meses. Diagnóstico após excluir celíaca, DII, infecção e sinais de alarme (exames: /siid.ex). Tratamento por sintoma dominante, em degraus: 1) dieta e antiespasmódico; 2) rifaximina ou tricíclico em dose baixa (/siid.2); 3) terapia cérebro-intestino.`,
`Uso oral

1. Brometo de pinavério 100 mg (Dicetel, genérico) ........ 60 comprimidos
   Tomar 1 comprimido de 12 em 12 horas, junto às refeições, com água, sem deitar logo após, por 30 dias.

2. Loperamida 2 mg (Imosec, genérico) ........ 1 caixa
   Tomar 1 comprimido após cada evacuação líquida, se necessário. Máximo de 4 comprimidos ao dia.

3. Probiótico 20 bilhões UFC ........ 30 doses
   Tomar 1 dose ao dia, por 30 dias.

4. Óleo de hortelã-pimenta (Mentha piperita) 0,2 mL, cápsula gastrorresistente (manipulado) ........ 90 cápsulas
   Tomar 1 cápsula 30 minutos antes das refeições, 3 vezes ao dia, por 30 dias. Evitar se refluxo importante.

Orientações:
- Dieta low FODMAP por 4 a 6 semanas, depois reintrodução gradual.
- Reduzir café, álcool, refrigerante e adoçantes (sorbitol, xilitol).
- Diário de sintomas e alimentos.
- Retorno em 6 a 8 semanas.`),

    tratamento("/siid.2", "SII-D refratária — rifaximina + amitriptilina (opção nortriptilina na janela)",
`SII-D refratária à primeira linha (sem resposta em 8 a 12 semanas). Rifaximina melhora distensão e diarreia (resposta ~40%, pode repetir até 2 vezes na recidiva). Amitriptilina em dose baixa age como neuromodulador visceral para dor, com efeito obstipante útil na SII-D. Escolher conforme o sintoma dominante: distensão/diarreia → rifaximina; dor → tricíclico. Amitriptilina é Beers: em paciente idoso, marcar a troca por nortriptilina (10-25 mg, Pamelor). ECG se cardiopata ou com outras drogas que alargam o QT. Tricíclico exige receita de controle especial (C1) em 2 vias.`,
`{formtoggle: name=Trocar amitriptilina por nortriptilina (paciente idoso); default=no}{endformtoggle}Uso oral

1. Rifaximina 550 mg (Xifaxan ou genérico) ........ 42 comprimidos
   Tomar 1 comprimido de 8 em 8 horas, por 14 dias.

{if: Trocar amitriptilina por nortriptilina (paciente idoso)}2. Cloridrato de nortriptilina 10 mg (Pamelor, genérico) ........ 30 cápsulas
   Tomar 1 cápsula (10 mg) à noite por 2 semanas; se bem tolerado, 2 cápsulas (20 mg) à noite, por 3 meses.

Orientações:
- Nortriptilina pode causar boca seca, sonolência, tontura ao levantar e constipação. Levantar devagar. Não suspender sem orientação.{else}2. Cloridrato de amitriptilina 25 mg (Amytril, genérico) ........ 30 comprimidos
   Tomar 1/2 comprimido (12,5 mg) à noite por 2 semanas, depois 1 comprimido (25 mg) à noite, por 3 meses.

Orientações:
- Amitriptilina pode causar boca seca, sonolência e constipação. Não suspender sem orientação.{endif}
- Manter dieta low FODMAP e antiespasmódico.`),

    tratamento("/siic", "SII com constipação — 1ª linha (psyllium, macrogol, pinavério, hortelã)",
`Síndrome do intestino irritável com predomínio de constipação (SII-C), Roma IV: dor abdominal recorrente ≥ 1 dia/semana nos últimos 3 meses, associada à evacuação ou à mudança de frequência/forma das fezes, com > 25% das evacuações Bristol 1-2 e < 25% Bristol 6-7. Diferente da constipação funcional, a dor é o sintoma central. Excluir hipotireoidismo, hipercalcemia, medicações constipantes e sinais de alarme (exames: /siic.ex). Tratamento em degraus: 1) fibra solúvel, macrogol e antiespasmódico; 2) prucaloprida e neuromodulador (/siic.2); 3) avaliar dissinergia evacuatória (manometria anorretal) e biofeedback.`,
`Uso oral

1. Psyllium (Plantago ovata) 3,4 g por dose (Metamucil sachê 5,85 g; Plantaben envelope 3,5 g) ........ 1 frasco/caixa
   Diluir 1 sachê ou 1 colher de sobremesa em 240 mL de água, 1 vez ao dia, aumentando para 2 vezes ao dia após 1 semana. Ingerir mais 1 copo de água em seguida.

2. Macrogol 3350 + eletrólitos (Muvinlax) ........ 1 caixa
   Diluir 1 sachê em 125 mL de água, 1 a 2 vezes ao dia, ajustar para fezes macias (Bristol 4).

3. Brometo de pinavério 100 mg (Dicetel, genérico) ........ 60 comprimidos
   Tomar 1 comprimido de 12 em 12 horas, junto às refeições, com água, por 30 dias.

4. Óleo de hortelã-pimenta (Mentha piperita) 0,2 mL, cápsula gastrorresistente (manipulado) ........ 90 cápsulas
   Tomar 1 cápsula 30 minutos antes das refeições, 3 vezes ao dia, por 30 dias. Evitar se refluxo importante.

Orientações:
- Hidratação de 2 litros/dia e atividade física regular.
- Sentar no vaso 10 a 15 minutos após o café da manhã, com os pés apoiados num banquinho.
- Não segurar a vontade de evacuar.
- Dieta low FODMAP se distensão importante.
- Evitar laxante estimulante de uso contínuo.
- Retorno em 6 a 8 semanas.`),

    tratamento("/siic.2", "SII-C refratária — prucaloprida 2 mg + resgates (opção 1 mg na janela)",
`SII-C refratária (sem resposta em 8 a 12 semanas). Prucaloprida (agonista 5-HT4) acelera o trânsito colônico; avaliar resposta em 4 semanas. Na bula brasileira, indicada para constipação crônica em mulheres sem resposta aos laxantes; em homens e na SII-C o uso é off-label. Acima de 65 anos ou TFG < 30: 1 mg ao dia. Neuromodulador para dor: preferir ISRS (não constipa) em vez de tricíclico. Persistindo, solicitar manometria anorretal para dissinergia e considerar IMO (teste respiratório com metano: /imo.ex). Resolor 2 mg com 28 comprimidos custa cerca de R$ 274-321.`,
`{formtoggle: name=Prucaloprida 1 mg (acima de 65 anos ou TFG < 30); default=no}{endformtoggle}Uso oral

{if: Prucaloprida 1 mg (acima de 65 anos ou TFG < 30)}1. Succinato de prucaloprida 1 mg (Resolor) ........ 28 comprimidos
   Tomar 1 comprimido ao dia, a qualquer hora, por 28 dias.{else}1. Succinato de prucaloprida 2 mg (Resolor) ........ 28 comprimidos
   Tomar 1 comprimido ao dia, a qualquer hora, por 28 dias.{endif}

2. Lactulose 667 mg/mL (Lactulona, Farlac) ........ 1 frasco
   Tomar 15 mL à noite se não evacuar em 48 horas. Pode piorar a distensão.

3. Bisacodil 5 mg (Dulcolax, Lactopurga) ........ 1 caixa
   Tomar 1 a 2 drágeas à noite, apenas como resgate, no máximo 2 vezes por semana.

Orientações:
- Manter psyllium, macrogol e antiespasmódico.
- Suspender o Resolor e avisar se dor abdominal intensa, palpitações ou diarreia persistente.`),

    tratamento("/siim", "SII mista — antiespasmódico (escolha na janela) + fibra + medicação por fase",
`Síndrome do intestino irritável com hábito misto (SII-M), Roma IV: dor abdominal recorrente associada à evacuação, com > 25% das evacuações Bristol 1-2 e > 25% Bristol 6-7. Alternância entre constipação e diarreia. Tratar o eixo dor e distensão com antiespasmódico e dieta, e as fases com medicação sob demanda. Investigar como na SII-D (/siim.ex: celíaca, calprotectina, tireoide).`,
`Uso oral

{note}{formmenu: name=Antiespasmódico; default=Otilônio (Lonium); Mebeverina (Duspatalin); Trimebutina (Digedrat)}{endnote}{if: Antiespasmódico contains 'Mebeverina'}1. Cloridrato de mebeverina 200 mg (Duspatalin) ........ 60 cápsulas
   Tomar 1 cápsula de 12 em 12 horas, 20 minutos antes das refeições, por 30 dias.{elseif: Antiespasmódico contains 'Trimebutina'}1. Maleato de trimebutina 200 mg (Digedrat) ........ 90 cápsulas
   Tomar 1 cápsula de 8 em 8 horas, antes das refeições, por 30 dias.{else}1. Brometo de otilônio 40 mg (Lonium) ........ 90 comprimidos
   Tomar 1 comprimido 20 minutos antes das refeições, 3 vezes ao dia, por 30 dias.{endif}

2. Psyllium (Plantago ovata) 3,4 g por dose (Metamucil sachê 5,85 g; Plantaben envelope 3,5 g) ........ 1 frasco/caixa
   Diluir 1 sachê ou 1 colher de sobremesa em 240 mL de água, 1 vez ao dia. Regula tanto as fezes endurecidas quanto as amolecidas.

3. Probiótico 20 bilhões UFC ........ 30 doses
   Tomar 1 dose ao dia, por 30 dias.

4. Loperamida 2 mg (Imosec, genérico) ........ 1 caixa
   Somente nas fases de diarreia: 1 comprimido após evacuação líquida, máximo de 4 ao dia.

5. Macrogol 3350 + eletrólitos (Muvinlax) ........ 1 caixa
   Somente nas fases de constipação: 1 sachê em 125 mL de água, 1 vez ao dia.

Orientações:
- Dieta low FODMAP por 4 a 6 semanas.
- Diário de fezes (Bristol) e alimentos.
- Hidratação e atividade física regulares.
- Retorno em 6 a 8 semanas.`),

    tratamento("/constip", "Constipação funcional — macrogol 1ª linha + psyllium + resgate",
`Constipação funcional, Roma IV. Há 3 meses, com início há 6 meses ou mais, ≥ 2 de: esforço, fezes endurecidas (Bristol 1-2), sensação de evacuação incompleta, sensação de obstrução anorretal ou manobras manuais, em > 25% das evacuações, ou < 3 evacuações por semana. Sem critérios de SII e sem fezes amolecidas sem laxante. Rever medicações constipantes (opioides, anticolinérgicos, bloqueador de canal de cálcio, ferro, antidepressivos). Tratamento em degraus: fibra e hidratação → macrogol → estimulante de resgate → prucaloprida (/siic.2) → investigar dissinergia (manometria anorretal). No idoso, prefira macrogol a lactulose (distende) e evite óleo mineral (risco de aspiração).`,
`Uso oral

1. Macrogol 3350 + eletrólitos (Muvinlax) ........ 1 caixa
   Diluir 1 sachê em 125 mL de água, 1 a 2 vezes ao dia. Ajustar a dose para 1 evacuação macia ao dia. Manter por pelo menos 2 a 3 meses, com retirada gradual.

2. Psyllium (Plantago ovata) 3,4 g por dose (Metamucil sachê 5,85 g; Plantaben envelope 3,5 g) ........ 1 frasco/caixa
   Diluir 1 sachê ou 1 colher de sobremesa em 240 mL de água, 1 vez ao dia. Aumentar aos poucos.

3. Picossulfato de sódio 7,5 mg/mL (Guttalax, Diltin) ........ 1 frasco
   Somente como resgate se não evacuar em 3 dias: 10 a 20 gotas à noite.

Orientações:
- Hidratação de 2 litros/dia, frutas (mamão, ameixa, kiwi) e atividade física.
- Treino evacuatório: sentar no vaso 10 a 15 minutos após o café da manhã, com os pés apoiados num banquinho.
- Não segurar a vontade de evacuar.
- Retorno em 6 a 8 semanas.`),

    tratamento("/dab", "Diarreia por ácidos biliares — prova terapêutica com colestiramina",
`Diarreia por má absorção de ácidos biliares. Ácidos biliares não reabsorvidos no íleo chegam ao cólon e causam diarreia aquosa, urgência e piora pós-prandial. Comum após colecistectomia, ressecção ileal, doença de Crohn ileal e em até 1/3 dos casos de SII-D. No Brasil não há teste específico de rotina (SeHCAT); o diagnóstico é por prova terapêutica com sequestrador de ácidos biliares. Resposta em até 1 semana reforça o diagnóstico. Uso off-label: a bula do Questran Light indica hipercolesterolemia. Colestiramina interfere na absorção de levotiroxina, varfarina, digoxina, anticoncepcional e vitaminas lipossolúveis; em uso prolongado, dosar vitamina D e INR. Questran Light com 50 envelopes custa cerca de R$ 480-575.`,
`Uso oral

1. Colestiramina 4 g, pó para suspensão (Questran Light) ........ 1 caixa com 50 envelopes
   Diluir 1 envelope em 150 mL de água ou suco, 1 vez ao dia, antes do café da manhã. Se necessário, aumentar para 1 envelope 2 vezes ao dia após 1 semana. Usar a menor dose que controle a diarreia.

Orientações:
- Tomar outros medicamentos 1 hora antes ou 4 a 6 horas depois da colestiramina, pois ela reduz a absorção deles.
- Pode causar constipação, gases e distensão.
- Reduzir gorduras na dieta.
- Retorno em 4 semanas.`),

    tratamento("/estufa", "Distensão e estufamento funcional — enzimas, probiótico, simeticona, hortelã",
`Distensão/estufamento abdominal funcional, Roma IV: sensação recorrente de abdome cheio, pressão ou gases, ou distensão visível, ≥ 1 dia/semana nos últimos 3 meses, sem critérios de SII, dispepsia ou constipação funcional. Mecanismos: fermentação de carboidratos, hipersensibilidade visceral e dissinergia abdominofrênica (o diafragma desce e a parede abdominal relaxa após as refeições). Excluir intolerância à lactose, SIBO, celíaca e constipação. Se persistir ou piorar ao longo do dia, investigar SIBO/IMO (/sibo.ex).`,
`Uso oral

1. Enzimas digestivas (manipulado) ........ 60 cápsulas
   Pancreatina 200 mg + bromelina 100 mg + papaína 100 mg + lactase 3.000 FCC + alfa-galactosidase 150 GalU, por cápsula.
   Tomar 1 cápsula no início do almoço e do jantar, por 30 dias.

2. Probiótico 20 bilhões UFC ........ 30 doses
   Tomar 1 dose ao dia, por 30 dias.

3. Simeticona 125 mg (Luftal Max, genérico) ........ 1 caixa
   Tomar 1 cápsula até 3 vezes ao dia, após as refeições, se necessário.

4. Óleo de hortelã-pimenta (Mentha piperita) 0,2 mL, cápsula gastrorresistente (manipulado) ........ 60 cápsulas
   Tomar 1 cápsula 30 minutos antes do almoço e do jantar, por 30 dias.

Orientações:
- Comer devagar, mastigar bem, evitar chiclete, canudo e bebidas gaseificadas.
- Reduzir feijão, repolho, cebola, adoçantes (sorbitol, xilitol) e excesso de frutas.
- Dieta low FODMAP por 4 a 6 semanas se não houver melhora.
- Exercício de respiração diafragmática após as refeições.
- Retorno em 4 a 6 semanas.`),

    tratamento("/lactose", "Intolerância à lactose — lactase antes dos laticínios + orientação",
`Intolerância à lactose (hipolactasia). Deficiência de lactase leva à fermentação da lactose no cólon, com distensão, flatulência, dor e diarreia 30 min a 2 h após laticínios. A maioria tolera até 12 g de lactose por refeição (1 copo de leite). Não é preciso excluir laticínios por completo: queijos curados e iogurte costumam ser tolerados. Diagnóstico pelo teste respiratório de hidrogênio com lactose (/lactose.ex) ou pela prova terapêutica.`,
`Uso oral

1. Lactase 10.000 FCC (Lactosil, Lacday) ........ 1 caixa
   Tomar 1 cápsula ou comprimido imediatamente antes de refeições com leite ou derivados.

2. Probiótico 20 bilhões UFC ........ 30 doses
   Tomar 1 dose ao dia, por 30 dias.

Orientações:
- Preferir leite e derivados sem lactose ou com baixo teor.
- Queijos curados (parmesão, muçarela, prato) e iogurte natural costumam ser bem tolerados.
- Manter fonte de cálcio na dieta (sem lactose, vegetais verde-escuros, sardinha).
- Ler rótulos: lactose aparece em pães, embutidos e medicamentos.`),

    tratamento("/dispepsia", "Dispepsia funcional — IBP + procinético (escolha IBP e procinético na janela)",
`Dispepsia funcional, Roma IV: plenitude pós-prandial, saciedade precoce, dor ou queimação epigástrica, há 3 meses com início há 6 meses ou mais, sem lesão estrutural na EDA. Subtipos: síndrome do desconforto pós-prandial (plenitude e saciedade → procinético) e síndrome da dor epigástrica (dor e queimação → IBP). Pesquisar e erradicar H. pylori. EDA se idade ≥ 40 anos ou sinais de alarme (/dispepsia.ex). Procinético padrão: bromoprida (risco extrapiramidal: evitar no idoso frágil e na doença de Parkinson). Domperidona alarga o QT: no máximo 7 dias (EMA) e evitar em cardiopata, QT longo ou com claritromicina, ondansetrona, azólicos ou antiarrítmicos. Refratária em 8 semanas: amitriptilina 10-25 mg à noite (nortriptilina no idoso) ou buspirona 10 mg 3x/dia antes das refeições (receita de controle especial C1 em 2 vias).`,
`Uso oral

{note}{formmenu: name=IBP; default=Dexlansoprazol 30 mg (Dexilant); Pantoprazol 40 mg (econômico)}{endnote}{if: IBP contains 'Pantoprazol'}1. Pantoprazol 40 mg (Pantozol, genérico) ........ 60 comprimidos
   Tomar 1 comprimido 30 minutos antes do café da manhã, por 60 dias.{else}1. Dexlansoprazol 30 mg (Dexilant) ........ 2 caixas com 30 cápsulas
   Tomar 1 cápsula pela manhã, em jejum, por 60 dias.{endif}

{note}{formmenu: name=Procinético; default=Bromoprida 10 mg; Domperidona 10 mg (máximo 7 dias)}{endnote}{if: Procinético contains 'Bromoprida'}2. Bromoprida 10 mg (Digesan, genérico) ........ 30 cápsulas
   Tomar 1 cápsula 15 minutos antes do jantar, por 30 dias. Máximo de 3 cápsulas ao dia.{else}2. Domperidona 10 mg (Motilium, genérico) ........ 1 caixa
   Tomar 1 comprimido 15 minutos antes do jantar, por no máximo 7 dias. Máximo de 3 comprimidos ao dia.{endif}

3. Probiótico 20 bilhões UFC ........ 30 doses
   Tomar 1 dose ao dia, por 30 dias.

4. Hidróxido de alumínio + hidróxido de magnésio + simeticona, suspensão (Mylanta Plus, Simeco Plus) ........ 1 frasco
   Tomar 10 mL após as refeições e ao deitar, se azia.

Orientações:
- Fracionar as refeições em porções menores, mastigar bem.
- Evitar frituras, gordura, café em excesso, álcool e cigarro.
- Evitar anti-inflamatórios e aspirina.
- Não deitar até 2 horas após as refeições.
- Retorno em 8 semanas.`),

    tratamento("/hp.quad", "H. pylori — quádrupla com bismuto 14 dias (1ª linha, V Consenso)",
`Erradicação do Helicobacter pylori com quádrupla com bismuto, 1ª linha preferencial do V Consenso Brasileiro (2026), por 14 dias. Independe da resistência à claritromicina; indicada também em quem já usou macrolídeo ou tem alergia à penicilina. Bismuto e tetraciclina costumam exigir farmácia de manipulação ou têm disponibilidade irregular: confirmar antes. Tetraciclina é contraindicada na gestação e abaixo de 8 anos. Metronidazol interage com varfarina e lítio. Antibióticos: receita em 2 vias. Doses do V Consenso: bismuto 240 mg 12/12 h, metronidazol 400-500 mg 6/6 h, tetraciclina 500 mg 6/6 h, por 10 a 14 dias. Vonoprazana 20 mg 12/12 h pode substituir o IBP. Controle de cura obrigatório (/hp.cura).`,
`Uso oral

1. Pantoprazol 40 mg (Pantozol, genérico) ........ 28 comprimidos
   Tomar 1 comprimido 30 minutos antes do café da manhã e 30 minutos antes do jantar, por 14 dias.

2. Subcitrato de bismuto coloidal 240 mg, cápsula (manipulado) ........ 28 cápsulas
   Tomar 1 cápsula de 12 em 12 horas, 30 minutos antes do café da manhã e do jantar, por 14 dias.

3. Cloridrato de tetraciclina 500 mg (genérico) ........ 56 cápsulas
   Tomar 1 cápsula 4 vezes ao dia, com água, por 14 dias. Não tomar com leite, antiácido, ferro ou cálcio (intervalo de 2 horas).

4. Metronidazol 400 mg (Flagyl, genérico) ........ 56 comprimidos
   Tomar 1 comprimido de 6 em 6 horas, após as refeições e ao deitar, por 14 dias.

5. Probiótico 20 bilhões UFC ........ 30 doses
   Tomar 1 dose ao dia, 2 horas longe dos antibióticos, por 30 dias.

Orientações:
- Não ingerir álcool durante o tratamento e até 72 horas após o metronidazol.
- O bismuto escurece as fezes e a língua; é esperado.
- Tetraciclina: tomar sentado ou em pé, sem deitar por 30 minutos; evitar sol.
- Controle de cura: teste respiratório com ureia ou antígeno fecal, 4 semanas ou mais após o fim dos antibióticos, com IBP suspenso 14 dias antes.`),

    {
      shortcut: "/bismuto",
      label: "Bismuto Manipulação",
      folder: RX,
      text:
`PRESCRIÇÃO MÉDICA – MANIPULAÇÃO

USO ORAL

1. Subcitrato de bismuto coloidal .......... 240 mg (expresso em Bi2O3)
   Excipiente compatível q.s.p. .......... 1 cápsula
   Forma farmacêutica: cápsula de liberação imediata
   Manipular: 28 (vinte e oito) cápsulas

   Posologia: tomar 1 cápsula por via oral, 30 minutos antes do café da manhã e 30 minutos antes do jantar, durante 14 dias, junto com os demais medicamentos do tratamento.

À farmácia: dose expressa em óxido de bismuto (Bi2O3); conferir a equivalência do insumo pelo certificado de análise. Não substituir por subsalicilato ou subnitrato de bismuto sem autorização do prescritor.

RECOMENDAÇÕES AO PACIENTE
- O bismuto ajuda a eliminar a bactéria H. pylori e protege a mucosa do estômago.
- Use junto com os outros medicamentos prescritos, durante os 14 dias, mesmo que os sintomas melhorem.
- Fezes e língua escurecidas são esperadas e desaparecem após o fim do tratamento.
- Não tome leite nem antiácidos nos 30 minutos antes e depois da cápsula.
- Não prolongue o uso por conta própria.
- Procure atendimento imediatamente se tiver fezes pretas, pegajosas e com mau cheiro acompanhadas de tontura ou fraqueza, ou vômitos com sangue.`
    },
    tratamento("/hp.tripla", "H. pylori — tríplice padrão 14 dias (opção de somar bismuto na janela)",
`Erradicação do Helicobacter pylori com tríplice padrão por 14 dias. Usar apenas se o paciente nunca usou claritromicina ou outro macrolídeo (azitromicina, eritromicina) e não tem alergia à penicilina. O V Consenso prefere a versão otimizada (somar bismuto). A apresentação pronta Pyloripac 14 blisters (lansoprazol + claritromicina + amoxicilina) substitui os itens de amoxicilina, claritromicina e IBP. Claritromicina alarga o QT e interage com estatinas, domperidona e varfarina. Outra alternativa do V Consenso: terapia dupla com vonoprazana 20 mg 12/12 h + amoxicilina 1 g 8/8 h por 14 dias. Controle de cura obrigatório (/hp.cura).`,
`{formtoggle: name=Somar bismuto (versão otimizada); default=no}{endformtoggle}Uso oral

1. Amoxicilina 500 mg (Amoxil, genérico) ........ 56 cápsulas
   Tomar 2 cápsulas (1 g) de 12 em 12 horas, por 14 dias.

2. Claritromicina 500 mg (Klaricid, genérico) ........ 28 comprimidos
   Tomar 1 comprimido de 12 em 12 horas, por 14 dias.

3. Pantoprazol 40 mg (Pantozol, genérico) ........ 28 comprimidos
   Tomar 1 comprimido 30 minutos antes do café da manhã e 30 minutos antes do jantar, por 14 dias.

{if: Somar bismuto (versão otimizada)}4. Subcitrato de bismuto coloidal 240 mg, cápsula (manipulado) ........ 28 cápsulas
   Tomar 1 cápsula de 12 em 12 horas, 30 minutos antes do café da manhã e do jantar, por 14 dias.

5. Probiótico 20 bilhões UFC ........ 30 doses{else}4. Probiótico 20 bilhões UFC ........ 30 doses{endif}
   Tomar 1 dose ao dia, 2 horas longe dos antibióticos, por 30 dias.

Orientações:
- Usar todos os medicamentos juntos, durante os 14 dias, mesmo que melhore.
- Evitar álcool durante o tratamento.
- Gosto metálico e fezes amolecidas podem ocorrer.{if: Somar bismuto (versão otimizada)}
- O bismuto escurece as fezes e a língua; é esperado.{endif}
- Suspender e procurar atendimento se urticária, inchaço no rosto, falta de ar ou diarreia intensa com sangue.
- Controle de cura: teste respiratório com ureia ou antígeno fecal, 4 semanas ou mais após o fim dos antibióticos, com IBP suspenso 14 dias antes.`),

    tratamento("/hp.pal", "H. pylori — resgate PAL com levofloxacino 14 dias",
`Resgate na falha de erradicação do Helicobacter pylori (não repetir claritromicina). Esquema PAL: pantoprazol + amoxicilina + levofloxacino por 14 dias. Se a falha foi com a quádrupla com bismuto, PAL é a opção; se foi com a tríplice, preferir a quádrupla com bismuto ou PAL. Após 2 falhas: cultura com antibiograma ou PCR para resistência. Levofloxacino é Beers no idoso (tendinopatia, delírio, hipoglicemia, aneurisma de aorta) e alarga o QT.`,
`Uso oral

1. Pantoprazol 40 mg (Pantozol, genérico) ........ 28 comprimidos
   Tomar 1 comprimido 30 minutos antes do café da manhã e 30 minutos antes do jantar, por 14 dias.

2. Amoxicilina 500 mg (Amoxil, genérico) ........ 56 cápsulas
   Tomar 2 cápsulas (1 g) de 12 em 12 horas, por 14 dias.

3. Levofloxacino 500 mg (Tavanic, genérico) ........ 14 comprimidos
   Tomar 1 comprimido ao dia, por 14 dias.

4. Probiótico 20 bilhões UFC ........ 30 doses
   Tomar 1 dose ao dia, 2 horas longe dos antibióticos, por 30 dias.

Orientações:
- Evitar álcool e exposição solar intensa.
- Suspender e avisar se dor ou inchaço em tendão (calcanhar), palpitações ou diarreia intensa.
- Separar levofloxacino de antiácido, ferro, cálcio e zinco por 2 horas.
- Controle de cura: teste respiratório com ureia ou antígeno fecal, 4 semanas ou mais após o fim dos antibióticos, com IBP suspenso 14 dias antes.`),

    tratamento("/gea", "Gastroenterite aguda — reidratação, racecadotrila, boulardii, ondansetrona",
`Gastroenterite aguda. Diarreia com ou sem vômitos há menos de 14 dias, geralmente viral e autolimitada (3 a 7 dias). A prioridade é a hidratação oral. Antibiótico só em disenteria com febre alta, imunossupressão ou sepse. Loperamida contraindicada se febre ou sangue nas fezes. Ondansetrona alarga o QT: evitar com domperidona, claritromicina ou QT longo conhecido. No idoso, atenção à desidratação e à suspensão temporária de diurético e IECA/BRA.`,
`Uso oral

1. Sais para reidratação oral (Hidrafix, Floralyte) ........ 1 caixa/frasco
   Beber 1 copo (200 mL) após cada evacuação líquida ou vômito, em pequenos goles, e ao longo do dia.

2. Racecadotrila 100 mg (Tiorfan) ........ 1 caixa
   Tomar 1 cápsula de 8 em 8 horas, até a diarreia parar, por no máximo 7 dias.

3. Saccharomyces boulardii 200 mg (Floratil, Repoflor) ........ 1 caixa
   Tomar 1 cápsula de 12 em 12 horas, por 5 dias.

4. Ondansetrona 4 mg, orodispersível (Vonau Flash, genérico) ........ 10 comprimidos
   Dissolver 1 comprimido na língua de 8 em 8 horas, se náuseas ou vômitos.

5. Butilbrometo de escopolamina 10 mg (Buscopan, genérico) ........ 20 drágeas
   Tomar 1 drágea de 8 em 8 horas, se cólica.

Orientações:
- Manter alimentação leve (arroz, batata, frango, banana, torradas); evitar leite, gordura, álcool e refrigerante.
- Lavar as mãos após ir ao banheiro e antes de preparar alimentos.
- Procurar emergência se sangue nas fezes, febre acima de 38,5 °C, vômitos que impeçam beber líquidos, tontura, pouca urina ou diarreia por mais de 7 dias.`),

    tratamento("/parasitose", "Desparasitação empírica — albendazol + secnidazol + ivermectina por peso",
`Desparasitação empírica em queixas de inapetência, constipação, diarreia, distensão ou prurido anal, em região de alta prevalência. Cobre helmintos (albendazol), protozoários como Giardia e ameba (secnidazol) e Strongyloides (ivermectina). Colher o parasitológico antes, se for investigar (/parasitose.ex). Albendazol e secnidazol são contraindicados na gestação (1º trimestre) e ivermectina na gestação e amamentação: confirmar antes. Antes de corticoide ou imunossupressor, tratar ou excluir estrongiloidíase.`,
`Uso oral

1. Albendazol 400 mg (Zentel, genérico) ........ 3 comprimidos
   Tomar 1 comprimido ao dia, após o almoço, por 3 dias.

2. Secnidazol 1.000 mg (Secnidal, genérico) ........ 2 comprimidos
   Tomar os 2 comprimidos juntos, à noite, após o jantar, em dose única.

3. Ivermectina 6 mg (Revectina, genérico) ........ 1 caixa
   Dose única, em jejum, conforme o peso: 15 a 24 kg: 1/2 comprimido; 25 a 35 kg: 1; 36 a 50 kg: 1 e 1/2; 51 a 65 kg: 2; 66 a 79 kg: 2 e 1/2; 80 kg ou mais: 3. Repetir a mesma dose em 7 dias.

Orientações:
- Não ingerir álcool até 4 dias após o secnidazol.
- Tratar os contactantes da casa se houver oxiúros (prurido anal).
- Lavar bem frutas e verduras, beber água filtrada, cortar as unhas.`),

    tratamento("/hemorroida", "Crise hemorroidária — diosmina + psyllium + pomada (escolha na janela)",
`Crise hemorroidária. Sangue vivo no papel ou no vaso, prolapso, desconforto e prurido. Base do tratamento: fibra, hidratação, evitar esforço, flavonoide e pomada por curto período. Hemorroida externa trombosada com dor intensa nas primeiras 72 horas: encaminhar para excisão. Sangramento retal com 45 anos ou mais, anemia ou mudança do hábito intestinal: colonoscopia (/proctologia.ex).`,
`Uso oral

1. Diosmina 450 mg + hesperidina 50 mg (Daflon 500, Diosmin) ........ 3 caixas com 30 comprimidos
   Dias 1 a 4: 3 comprimidos de 12 em 12 horas. Dias 5 a 7: 2 comprimidos de 12 em 12 horas. A partir do dia 8: 1 comprimido de 12 em 12 horas, até terminar.

2. Psyllium (Plantago ovata) 3,4 g por dose (Metamucil sachê 5,85 g; Plantaben envelope 3,5 g) ........ 1 frasco/caixa
   Diluir 1 sachê em 240 mL de água, 1 a 2 vezes ao dia.

Uso tópico

{note}{formmenu: name=Pomada; default=Proctyl (policresuleno + cinchocaína); Ultraproct (com corticoide, até 7 dias); Hemovirtus (uso mais prolongado)}{endnote}{if: Pomada contains 'Ultraproct'}3. Fluocortolona + cloridrato de cinchocaína, pomada (Ultraproct) ........ 1 bisnaga com aplicador
   Aplicar na região anal e no canal anal, com o aplicador, após a higiene, de 12 em 12 horas e após as evacuações, por no máximo 7 dias.{elseif: Pomada contains 'Hemovirtus'}3. Pomada Hemovirtus ........ 1 bisnaga com aplicador
   Aplicar na região anal, após a higiene, de 12 em 12 horas e após as evacuações, por até 14 dias.{else}3. Policresuleno + cloridrato de cinchocaína, pomada (Proctyl) ........ 1 bisnaga com aplicador
   Aplicar na região anal e no canal anal, com o aplicador, após a higiene, de 12 em 12 horas e após as evacuações, por 7 a 10 dias.{endif}

Orientações:
- Banho de assento morno 10 a 15 minutos, 2 a 3 vezes ao dia.
- Higiene com água e sabonete neutro; evitar papel higiênico áspero.
- Não permanecer no vaso usando o celular; evitar esforço.
- Procurar emergência se sangramento volumoso, tontura ou dor intensa com nódulo endurecido.`),

    tratamento("/fissura", "Fissura anal — diltiazem 2% tópico (ou nifedipina) + amolecer fezes",
`Fissura anal. Dor intensa durante e após a evacuação (cortante, por minutos a horas), com pouco sangue vivo. Geralmente na linha média posterior. Aguda: menos de 6 semanas. Tratamento: amolecer as fezes e relaxar o esfíncter com bloqueador de canal de cálcio tópico por 6 a 8 semanas. Fissura crônica, lateral ou múltipla: encaminhar ao coloproctologista (excluir Crohn, IST, neoplasia).`,
`Uso tópico

{note}{formmenu: name=Pomada; default=Diltiazem 2%; Nifedipina 0,2% + lidocaína 1,5%}{endnote}{if: Pomada contains 'Nifedipina'}1. Nifedipina 0,2% + lidocaína 1,5%, pomada (manipulado) ........ 30 g
   Aplicar uma pequena quantidade (tamanho de uma ervilha) na borda anal, de 12 em 12 horas, por 8 semanas. Pode causar dor de cabeça leve no início.{else}1. Cloridrato de diltiazem 2%, pomada (manipulado) ........ 30 g
   Aplicar uma pequena quantidade (tamanho de uma ervilha) na borda anal, de 12 em 12 horas, por 8 semanas.{endif}

2. Lidocaína 2%, gel (Xylocaína gel, genérico) ........ 1 bisnaga
   Aplicar na região anal 10 minutos antes de evacuar, se dor.

Uso oral

3. Psyllium (Plantago ovata) 3,4 g por dose (Metamucil sachê 5,85 g; Plantaben envelope 3,5 g) ........ 1 frasco/caixa
   Diluir 1 sachê em 240 mL de água, 1 a 2 vezes ao dia.

4. Macrogol 3350 + eletrólitos (Muvinlax) ........ 1 caixa
   Diluir 1 sachê em 125 mL de água, 1 vez ao dia, se fezes endurecidas.

Orientações:
- Banho de assento morno 10 a 15 minutos após cada evacuação.
- Hidratação de 2 litros/dia e alimentação rica em fibras.
- Não fazer esforço para evacuar.
- Retorno em 6 a 8 semanas.`),

    tratamento("/esteatose", "Esteatose hepática (MASLD) — perda de peso 7-10% + silimarina coadjuvante",
`Doença hepática esteatótica associada à disfunção metabólica (MASLD). Esteatose no ultrassom com pelo menos 1 fator metabólico (sobrepeso, glicemia alterada, hipertensão, triglicérides alto ou HDL baixo). O único tratamento com benefício comprovado é perder 7 a 10% do peso. Estratificar fibrose pelo FIB-4 (/fib4): ≥ 1,3 pede elastografia. Silimarina é coadjuvante, sem efeito comprovado sobre fibrose. Diabético ou obeso: considerar agonista de GLP-1 (semaglutida, tirzepatida) ou pioglitazona com o endocrinologista; semaglutida 2,4 mg tem aprovação regulatória para esteato-hepatite (MASH) com fibrose F2-F3.`,
`Uso oral

1. Silimarina 200 mg (Steaton) ........ 90 dias de tratamento
   Tomar conforme a bula, por 90 dias.

Orientações:
- Meta de perda de 7 a 10% do peso em 6 a 12 meses, de forma gradual.
- Atividade física: 150 minutos por semana de caminhada ou exercício, mais musculação 2 vezes por semana.
- Dieta mediterrânea: reduzir açúcar, refrigerante, suco industrializado, farinha branca e ultraprocessados.
- Suspender ou reduzir ao máximo o álcool.
- Café sem açúcar (2 a 3 xícaras/dia) é permitido e pode proteger o fígado.
- Controlar diabetes, pressão e colesterol.
- Reavaliar enzimas hepáticas, perfil metabólico e FIB-4 em 6 meses.`),

    tratamento("/anemia.ferro", "Anemia ferropriva leve — ferro oral 90 dias (escolha versão SUS na janela)",
`Anemia ferropriva leve (ferritina baixa, hemoglobina pouco reduzida). Repor ferro por 90 dias e manter mais 3 meses após normalizar a hemoglobina para recompor o estoque. Investigar sempre a causa: perda menstrual, dieta, má absorção (celíaca, H. pylori, IBP crônico) ou perda digestiva oculta. Homem ou mulher pós-menopausa: EDA e colonoscopia (/anemia.gi).`,
`Uso oral

{note}{formmenu: name=Ferro; default=Ferro polimaltosado (Noripurum); Sulfato ferroso (SUS, baixo custo)}{endnote}{if: Ferro contains 'Sulfato'}1. Sulfato ferroso 40 mg de ferro elementar (genérico, SUS) ........ 90 comprimidos
   Tomar 1 comprimido ao dia ou em dias alternados, em jejum, com suco de laranja, por 90 dias.{else}1. Ferro polimaltosado 100 mg de ferro elementar (Noripurum, genérico) ........ 90 comprimidos
   Tomar 1 comprimido mastigável ao dia, após o almoço, por 90 dias.{endif}

2. Mecobalamina 1.000 mcg, sublingual (somente se B12 baixa) ........ 30 comprimidos
   Dissolver 1 comprimido sob a língua, 1 vez ao dia, por 30 dias.

Orientações:
- Comer carne vermelha, fígado, feijão e folhas verde-escuras, com fruta cítrica na refeição.
- Evitar leite, café e chá junto com o ferro.
- Fezes escurecidas são esperadas.
- Repetir hemograma e ferritina em 90 dias.`),

    // =========================================================================
    // 02.3. GASTRO · ORIENTAÇÕES AO PACIENTE (colar no fim da receita ou mandar no chat da teleconsulta)
    // =========================================================================
    {
      shortcut: "/fodmap",
      label: "Dieta low FODMAP — orientação ao paciente (receita ou chat da teleconsulta)",
      folder: PT,
      text:
`DIETA LOW FODMAP (4 a 6 semanas, depois reintroduzir um grupo por semana)

EVITAR:
- Leite, iogurte comum, sorvete, requeijão, leite condensado
- Trigo e centeio em grande quantidade (pão francês, macarrão, biscoito)
- Feijão, grão-de-bico, lentilha, ervilha, soja
- Cebola, alho, alho-poró, couve-flor, brócolis, repolho, cogumelo, aspargo
- Maçã, pera, manga, melancia, pêssego, ameixa, frutas secas, mel
- Adoçantes terminados em "ol" (sorbitol, manitol, xilitol), chicletes e balas diet
- Refrigerante, sucos industrializados com xarope de frutose

PODE CONSUMIR:
- Leite e derivados sem lactose, queijos curados (muçarela, parmesão, prato)
- Arroz, tapioca, cuscuz de milho, batata, mandioca, aveia, quinoa, pão sem glúten
- Carnes, frango, peixe e ovos
- Cenoura, abobrinha, abóbora, pepino, tomate, alface, espinafre, berinjela, pimentão
- Banana (não muito madura), mamão, laranja, tangerina, abacaxi, morango, uva, kiwi, maracujá
- Azeite com alho (sem os pedaços), cebolinha (parte verde)

DICAS:
- Comer devagar e mastigar bem.
- Fazer 3 refeições principais e até 2 lanches, sem beliscar.
- Beber 2 litros de água por dia.
- Anotar alimentos e sintomas num diário.
- O objetivo não é cortar para sempre: é descobrir o que você tolera.`
    },
    {
      shortcut: "/alarme",
      label: "Sinais de alarme digestivos — quando procurar emergência (paciente)",
      folder: PT,
      text:
`PROCURE ATENDIMENTO DE EMERGÊNCIA SE:
- Sangue vivo em quantidade ou fezes pretas e com mau cheiro
- Vômitos persistentes ou com sangue
- Dor abdominal intensa, contínua ou que piora rápido
- Barriga muito inchada sem eliminar gases nem fezes
- Febre alta com diarreia
- Tontura, desmaio, boca seca e pouca urina (desidratação)

AVISE SEU MÉDICO E ANTECIPE O RETORNO SE:
- Perda de peso sem explicação
- Diarreia que acorda você à noite
- Dificuldade para engolir
- Mudança recente do hábito intestinal após os 50 anos
- Anemia em exame de sangue`
    },

    // =========================================================================
    // 03. GERIATRIA
    // =========================================================================
    {
      shortcut: "/aga",
      label: "Avaliação Geriátrica Ampla (AGA) Estruturada + IMC do Idoso",
      folder: "03. Geriatria",
      text:
`AVALIAÇÃO GERIÁTRICA AMPLA (AGA) — {time: DD/MM/YYYY}

1. IDENTIFICAÇÃO E SUPORTE SOCIAL:
• Idade: {formtext: name=Idade (anos); default=76} anos | Acompanhante/Cuidador principal: {formtext: name=Acompanhante; default=Comparece acompanhado(a) de familiar}
• Arranjo domiciliar e rede de apoio: {formtext: name=Suporte Social; default=Reside com familiares, bom suporte social}

2. FUNCIONALIDADE GLOBAL:
• AVDs Básicas (Índice de Katz — 0 a 6): {formmenu: name=Katz (AVDs Básicas); default=6/6 — Independente para todas as AVDs básicas (banho, vestir-se, higiene, transferência, continência, alimentação); 5/6 — Dependência parcial em 1 AVD básica; 3 a 4/6 — Dependência moderada para AVDs básicas; 0 a 2/6 — Dependência importante para AVDs básicas}
• AVDs Instrumentais (Escala de Lawton — 9 a 27): {formmenu: name=Lawton (AIVDs); default=Independente para AIVDs (finanças, medicações, transporte, telefone, compras); Dependência parcial para AIVDs (necessita supervisão em finanças e medicações); Dependente para a maioria das AIVDs}

3. COGNIÇÃO E HUMOR:
• Queixa cognitiva / Memória: {formmenu: name=Cognição; default=Cognição preservada, sem impacto funcional. MEEM compatível com a escolaridade.; Queixa subjetiva de esquecimentos recentes, mantendo funcionalidade.; Declínio cognitivo em investigação / acompanhamento.}
• Humor e Sono (GDS-15): {formmenu: name=Humor e Sono; default=Humor eutímico, sem critérios para transtorno depressivo. Sono preservado.; Sintomas depressivos leves / apatia em avaliação.; Insônia de manutenção / fragmentação do sono.}

4. MOBILIDADE, EQUILÍBRIO E QUEDAS:
• Marcha e Transferência (TUG): {formmenu: name=Mobilidade e Marcha; default=Marcha independente e segura, sem dispositivo de auxílio (TUG < 12s).; Marcha lentificada / cautelosa, usa bengala para longas distâncias.; Instabilidade postural com alto risco de quedas / usa andador.}
• Histórico de quedas nos últimos 12 meses: {formmenu: name=Quedas no último ano; default=Nega quedas no último ano.; 1 queda sem fratura nos últimos 12 meses.; Quedas recorrentes (2 ou mais) — orientado protocolo de prevenção.}

5. NUTRIÇÃO, ESFÍNCTERES E SENSORIAL:
• Peso: {formtext: name=Peso (kg); default=65} kg | Altura: {formtext: name=Altura (m); default=1.62} m | IMC Geriátrico: {=imc(Peso (kg), Altura (m))} kg/m² — {=classImc(Peso (kg), Altura (m), Idade (anos))}
• Continência Urinária e Fecal: {formtext: name=Continência; default=Continente urinário e fecal}
• Visão e Audição: {formtext: name=Sensorial; default=Visão corrigida com óculos, audição funcional}

6. POLIFARMÁCIA E CONCILIAÇÃO MEDICAMENTOSA:
• Medicações em uso e revisão pelos Critérios de Beers: {formparagraph: name=Conciliação e Beers; default=Realizada conciliação medicamentosa; sem uso de medicamentos potencialmente inapropriados (MPI) ativos.}

7. SÍNTESE E PLANO DE CUIDADO GERIÁTRICO:
• Classificação Clínico-Funcional: {formmenu: name=Fragilidade; default=Idoso Robusto (Independente e autônomo); Idoso Pré-Frágil (Em risco de fragilização); Idoso Frágil (Com declínio funcional estabelecido)}
• Conduta:
{formparagraph: name=Plano Geriátrico; default=1. Estímulo à atividade física multicomponente (treino de força e equilíbrio);\n2. Adequação proteico-calórica e hidratação;\n3. Atualização vacinal (Influenza, Pneumocócica, Herpes-Zóster, dT, COVID-19);\n4. Prevenção ambiental de quedas.}{cursor}`
    },
    {
      shortcut: "/clcr",
      label: "Calculadora de Clearance de Creatinina (Cockcroft-Gault) & Função Renal",
      folder: "03. Geriatria",
      text:
`AVALIAÇÃO DA FUNÇÃO RENAL (FÓRMULA DE COCKCROFT-GAULT):
• Idade: {formtext: name=Idade (anos); default=78} anos | Peso: {formtext: name=Peso (kg); default=64} kg | Sexo: {formmenu: name=Sexo; default=Feminino; Masculino}
• Creatinina Sérica: {formtext: name=Creatinina (mg/dL); default=1.1} mg/dL
• Clearance de Creatinina Estimado (ClCr): {=cockcroft(Idade (anos), Peso (kg), Creatinina (mg/dL), Sexo)} mL/min
• Classificação Funcional Estimada: {=estagioDrc(cockcroft(Idade (anos), Peso (kg), Creatinina (mg/dL), Sexo))}
• Conduta Renal: Evitar drogas nefrotóxicas (AINEs, contrastes iodados desnecessários) e ajustar doses de medicamentos de excreção renal conforme ClCr.{cursor}`
    },
    {
      shortcut: "/quedas",
      label: "Plano de Prevenção de Quedas e Adaptação Domiciliar para Idosos",
      folder: GPT,
      text:
`ORIENTAÇÕES DE PREVENÇÃO DE QUEDAS E SEGURANÇA DOMICILIAR

1. ADAPTAÇÕES NO AMBIENTE DOMÉSTICO:
• Retirar tapetes soltos, fios atravessados e objetos baixos nas áreas de circulação;
• Instalar barras de apoio firmes dentro do box (próximo ao chuveiro) e ao lado do vaso sanitário;
• Utilizar tapete antiderrapante dentro do box e, se necessário, cadeira própria de banho;
• Manter iluminação noturna (luz de presença/sensor) no quarto, corredor e banheiro;
• Evitar pisos encerados ou molhados; utilizar corrimão bilateral em escadas.

2. CUIDADOS PESSOAIS E MEDICAMENTOSOS:
• Utilizar sempre calçados fechados, firmes no calcanhar e com solado de borracha antiderrapante (evitar chinelos de dedo ou meias lisas);
• Ao acordar ou levantar-se da cama/poltrona, sentar-se na borda por 1 a 2 minutos antes de ficar em pé (prevenção de hipotensão postural);
• Manter hidratação adequada ao longo do dia e revisão periódica da acuidade visual;
• Praticar fisioterapia motora / exercícios de fortalecimento muscular de membros inferiores e equilíbrio.{cursor}`
    },
    {
      shortcut: "/delirium",
      label: "Manejo Não-Farmacológico de Delirium e Higiene do Sono no Idoso",
      folder: GPT,
      text:
`ORIENTAÇÕES — HIGIENE DO SONO E PREVENÇÃO DE CONFUSÃO MENTAL (DELIRIUM) NO IDOSO:

1. CICLO SONO-VIGÍLIA E ORIENTAÇÃO AMBIENTAL:
• Estimular exposição à luz solar natural pela manhã e manter o ambiente bem iluminado e ativo durante o dia;
• Evitar cochilos prolongados após as 15h;
• À noite, reduzir estímulos sonoros e luminosos (desligar TV no quarto ao dormir, manter apenas luz noturna indireta para segurança);
• Manter relógio visível, calendário atualizado e objetos familiares no ambiente;
• Garantir o uso diário dos óculos e aparelhos auditivos durante o dia.

2. FATORES PRECIPITANTES A VIGIAR:
• Manter boa hidratação oral diurna (evitar excesso de líquidos 2h antes de deitar para reduzir noctúria);
• Vigiar hábito intestinal (constipação/fecaloma), retenção urinária, dor não controlada ou sinais precoces de infecção;
• Evitar medicamentos sedativos/hipnóticos benzodiazepínicos e fármacos com ação anticolinérgica.{cursor}`
    },
    {
      shortcut: "/desprescricao",
      label: "Registro de Revisão de Polifarmácia e Desprescrição Gradual (Beers)",
      folder: "03. Geriatria",
      text:
`REVISÃO FARMACOTERAPÊUTICA E PLANO DE DESPRESCRIÇÃO SEGURA:

• Medicamento(s) em revisão (Critérios de Beers / STOPP-START): {formtext: name=Medicamento Alvo; default=Uso prolongado de IBP / Benzodiazepínico / Polifarmácia}
• Motivo clínico da desprescrição: {formmenu: name=Motivo; default=Risco de eventos adversos superior ao benefício clínico atual no idoso; Ausência de indicação atual para manutenção por longo prazo; Prevenção de quedas, sedação diurna e declínio cognitivo; Simplificação posológica e redução de interações medicamentosas}
• Esquema de desmame / substituição orientado:
{formparagraph: name=Esquema de Desmame; default=Redução gradual de 25% a 50% da dose a cada 2 semanas, com monitoramento clínico de sintomas de rebote.}
• Paciente e familiares orientados quanto ao cronograma e sinais de retorno.{cursor}`
    },

    // ---- 03. Geriatria · Escalas de avaliação (pontuação e interpretação automáticas) ----
    {
      shortcut: "/meem",
      label: "MEEM — Miniexame do Estado Mental com referência por escolaridade (Brucki 2003)",
      folder: GAV,
      text:
`MINIEXAME DO ESTADO MENTAL (MEEM): {formtext: name=Pontuação MEEM (0 a 30); default=} / 30 pontos
Escolaridade: {formmenu: name=Escolaridade; default=Analfabeto (referência 20); 1 a 4 anos (referência 25); 5 a 8 anos (referência 26,5); 9 a 11 anos (referência 28); Mais de 11 anos (referência 29)}
Interpretação: {if: Pontuação MEEM (0 a 30) = ''}preencher a pontuação.{elseif: (Escolaridade contains 'Analfabeto' and Pontuação MEEM (0 a 30) < 20) or (Escolaridade contains '1 a 4' and Pontuação MEEM (0 a 30) < 25) or (Escolaridade contains '5 a 8' and Pontuação MEEM (0 a 30) < 26.5) or (Escolaridade contains '9 a 11' and Pontuação MEEM (0 a 30) < 28) or (Escolaridade contains 'Mais de 11' and Pontuação MEEM (0 a 30) < 29)}abaixo da mediana esperada para a escolaridade — rastreio positivo; prosseguir investigação de declínio cognitivo (/demencia.ex).{else}compatível com a escolaridade.{endif}{cursor}`
    },
    {
      shortcut: "/gds15",
      label: "GDS-15 — Escala de Depressão Geriátrica (pontuação e interpretação)",
      folder: GAV,
      text:
`ESCALA DE DEPRESSÃO GERIÁTRICA (GDS-15): {formtext: name=Pontuação GDS-15 (0 a 15); default=} / 15 pontos
Interpretação: {if: Pontuação GDS-15 (0 a 15) = ''}preencher a pontuação.{elseif: Pontuação GDS-15 (0 a 15) >= 11}sugestivo de depressão grave (11 a 15).{elseif: Pontuação GDS-15 (0 a 15) >= 6}sugestivo de depressão leve a moderada (6 a 10).{else}sem sintomas depressivos significativos (0 a 5).{endif}{cursor}`
    },
    {
      shortcut: "/katz",
      label: "Índice de Katz — atividades básicas de vida diária (contagem automática)",
      folder: GAV,
      text:
`ATIVIDADES BÁSICAS DE VIDA DIÁRIA (ÍNDICE DE KATZ):
• Banho: {formmenu: name=Banho; default=Independente; Dependente}
• Vestir-se: {formmenu: name=Vestir-se; default=Independente; Dependente}
• Uso do banheiro: {formmenu: name=Uso do banheiro; default=Independente; Dependente}
• Transferência: {formmenu: name=Transferência; default=Independente; Dependente}
• Continência: {formmenu: name=Continência; default=Independente; Dependente}
• Alimentação: {formmenu: name=Alimentação; default=Independente; Dependente}
Resultado: independente em {=(Banho = 'Independente' ? 1 : 0) + (Vestir-se = 'Independente' ? 1 : 0) + (Uso do banheiro = 'Independente' ? 1 : 0) + (Transferência = 'Independente' ? 1 : 0) + (Continência = 'Independente' ? 1 : 0) + (Alimentação = 'Independente' ? 1 : 0)} de 6 atividades — {if: (Banho = 'Independente' ? 1 : 0) + (Vestir-se = 'Independente' ? 1 : 0) + (Uso do banheiro = 'Independente' ? 1 : 0) + (Transferência = 'Independente' ? 1 : 0) + (Continência = 'Independente' ? 1 : 0) + (Alimentação = 'Independente' ? 1 : 0) = 6}independente para ABVD.{elseif: (Banho = 'Independente' ? 1 : 0) + (Vestir-se = 'Independente' ? 1 : 0) + (Uso do banheiro = 'Independente' ? 1 : 0) + (Transferência = 'Independente' ? 1 : 0) + (Continência = 'Independente' ? 1 : 0) + (Alimentação = 'Independente' ? 1 : 0) >= 3}dependência parcial.{else}dependência importante.{endif}{cursor}`
    },
    {
      shortcut: "/cfs",
      label: "Escala Clínica de Fragilidade (CFS 1 a 9)",
      folder: GAV,
      text:
`ESCALA CLÍNICA DE FRAGILIDADE (CFS): {formmenu: name=CFS; default=1 — Muito em forma; 2 — Em forma (sem doença ativa, menos em forma que o nível 1); 3 — Controlando bem (doenças controladas, não ativo além da caminhada); 4 — Vivendo com fragilidade muito leve (lentificado, sintomas limitam atividades); 5 — Fragilidade leve (dependência em AIVD); 6 — Fragilidade moderada (ajuda em todas as atividades externas e no banho); 7 — Fragilidade grave (dependente para cuidados pessoais, estável); 8 — Fragilidade muito grave (totalmente dependente, fim de vida próximo); 9 — Doente terminal (expectativa de vida < 6 meses)}{cursor}`
    },
    {
      shortcut: "/sarcf",
      label: "SARC-F — rastreio de sarcopenia (≥ 4 sugere sarcopenia)",
      folder: GAV,
      text:
`RASTREIO DE SARCOPENIA (SARC-F):
• Força — dificuldade para levantar 4,5 kg: {formmenu: name=Força (0 nenhuma, 1 alguma, 2 muita ou incapaz); default=0; 1; 2}
• Ajuda para caminhar pelo cômodo: {formmenu: name=Caminhar (0 nenhuma, 1 alguma, 2 muita ou incapaz); default=0; 1; 2}
• Levantar da cadeira ou cama: {formmenu: name=Levantar (0 nenhuma, 1 alguma, 2 muita ou incapaz sem ajuda); default=0; 1; 2}
• Subir 10 degraus: {formmenu: name=Escadas (0 nenhuma, 1 alguma, 2 muita ou incapaz); default=0; 1; 2}
• Quedas no último ano: {formmenu: name=Quedas (0 nenhuma, 1 de uma a três, 2 quatro ou mais); default=0; 1; 2}
Pontuação: {=Força (0 nenhuma, 1 alguma, 2 muita ou incapaz) + Caminhar (0 nenhuma, 1 alguma, 2 muita ou incapaz) + Levantar (0 nenhuma, 1 alguma, 2 muita ou incapaz sem ajuda) + Escadas (0 nenhuma, 1 alguma, 2 muita ou incapaz) + Quedas (0 nenhuma, 1 de uma a três, 2 quatro ou mais)} / 10 — {if: Força (0 nenhuma, 1 alguma, 2 muita ou incapaz) + Caminhar (0 nenhuma, 1 alguma, 2 muita ou incapaz) + Levantar (0 nenhuma, 1 alguma, 2 muita ou incapaz sem ajuda) + Escadas (0 nenhuma, 1 alguma, 2 muita ou incapaz) + Quedas (0 nenhuma, 1 de uma a três, 2 quatro ou mais) >= 4}sugestivo de sarcopenia: confirmar com força de preensão palmar e teste de sentar e levantar 5 vezes; ver /sarcopenia.ex.{else}rastreio negativo.{endif}{cursor}`
    },
    {
      shortcut: "/man",
      label: "MAN-SF — Miniavaliação Nutricional reduzida (12 a 14 normal, 8 a 11 risco, 0 a 7 desnutrição)",
      folder: GAV,
      text:
`MINIAVALIAÇÃO NUTRICIONAL REDUZIDA (MAN-SF):
• A. Redução da ingestão nos últimos 3 meses: {formmenu: name=A Ingestão (0 grave, 1 moderada, 2 sem redução); default=2; 1; 0}
• B. Perda de peso nos últimos 3 meses: {formmenu: name=B Perda de peso (0 mais de 3 kg, 1 não sabe, 2 entre 1 e 3 kg, 3 sem perda); default=3; 2; 1; 0}
• C. Mobilidade: {formmenu: name=C Mobilidade (0 restrito ao leito ou cadeira, 1 deambula em casa, 2 sai de casa); default=2; 1; 0}
• D. Estresse psicológico ou doença aguda nos últimos 3 meses: {formmenu: name=D Estresse agudo (0 sim, 2 não); default=2; 0}
• E. Problemas neuropsicológicos: {formmenu: name=E Neuropsicológico (0 demência ou depressão grave, 1 demência leve, 2 sem problemas); default=2; 1; 0}
• F. IMC: {formmenu: name=F IMC (0 menor que 19, 1 de 19 a 21, 2 de 21 a 23, 3 maior ou igual a 23); default=3; 2; 1; 0}
Pontuação: {=A Ingestão (0 grave, 1 moderada, 2 sem redução) + B Perda de peso (0 mais de 3 kg, 1 não sabe, 2 entre 1 e 3 kg, 3 sem perda) + C Mobilidade (0 restrito ao leito ou cadeira, 1 deambula em casa, 2 sai de casa) + D Estresse agudo (0 sim, 2 não) + E Neuropsicológico (0 demência ou depressão grave, 1 demência leve, 2 sem problemas) + F IMC (0 menor que 19, 1 de 19 a 21, 2 de 21 a 23, 3 maior ou igual a 23)} / 14 — {if: A Ingestão (0 grave, 1 moderada, 2 sem redução) + B Perda de peso (0 mais de 3 kg, 1 não sabe, 2 entre 1 e 3 kg, 3 sem perda) + C Mobilidade (0 restrito ao leito ou cadeira, 1 deambula em casa, 2 sai de casa) + D Estresse agudo (0 sim, 2 não) + E Neuropsicológico (0 demência ou depressão grave, 1 demência leve, 2 sem problemas) + F IMC (0 menor que 19, 1 de 19 a 21, 2 de 21 a 23, 3 maior ou igual a 23) >= 12}estado nutricional normal.{elseif: A Ingestão (0 grave, 1 moderada, 2 sem redução) + B Perda de peso (0 mais de 3 kg, 1 não sabe, 2 entre 1 e 3 kg, 3 sem perda) + C Mobilidade (0 restrito ao leito ou cadeira, 1 deambula em casa, 2 sai de casa) + D Estresse agudo (0 sim, 2 não) + E Neuropsicológico (0 demência ou depressão grave, 1 demência leve, 2 sem problemas) + F IMC (0 menor que 19, 1 de 19 a 21, 2 de 21 a 23, 3 maior ou igual a 23) >= 8}risco de desnutrição.{else}desnutrição.{endif}{cursor}`
    },
    {
      shortcut: "/cam",
      label: "CAM — Confusion Assessment Method (rastreio de delirium)",
      folder: GAV,
      text:
`CONFUSION ASSESSMENT METHOD (CAM):
• 1. Início agudo e curso flutuante: {formmenu: name=Critério 1 (início agudo e flutuante); default=Ausente; Presente}
• 2. Desatenção: {formmenu: name=Critério 2 (desatenção); default=Ausente; Presente}
• 3. Pensamento desorganizado: {formmenu: name=Critério 3 (pensamento desorganizado); default=Ausente; Presente}
• 4. Alteração do nível de consciência: {formmenu: name=Critério 4 (nível de consciência alterado); default=Ausente; Presente}
Resultado: {if: Critério 1 (início agudo e flutuante) = 'Presente' and Critério 2 (desatenção) = 'Presente' and (Critério 3 (pensamento desorganizado) = 'Presente' or Critério 4 (nível de consciência alterado) = 'Presente')}CAM POSITIVO — delirium provável. Buscar causa precipitante (/delirium.ex) e revisar medicações.{else}CAM negativo.{endif}{cursor}`
    },

    // =========================================================================
    // 03.1. GERIATRIA · PEDIDOS DE EXAMES (insere na hora, sem janela)
    // =========================================================================
    exameGer("/ger.ex", "Avaliação laboratorial periódica do idoso · Z00.0",
`Solicito:

Hemograma completo
Glicemia de jejum e hemoglobina glicada
Colesterol total e frações, triglicerídeos
Creatinina e ureia
Sódio, potássio e cálcio
TGO (AST), TGP (ALT) e gama-GT
TSH e T4 livre
Vitamina B12
Vitamina D (25-OH)
Ácido fólico
Albumina
Urina tipo I (EAS)
Eletrocardiograma de repouso

Indicação: avaliação clínica periódica do idoso (Z00.0)

Observação: calcular a função renal estimada (/clcr) para ajuste de doses. Rastreios oncológicos conforme idade, sexo e expectativa de vida.`),

    exameGer("/demencia.ex", "Declínio cognitivo — causas reversíveis + neuroimagem · F03 / R41.8",
`Solicito:

Hemograma completo
Glicemia de jejum e hemoglobina glicada
Creatinina e ureia
Sódio, potássio, cálcio e magnésio
TGO (AST), TGP (ALT) e gama-GT
Albumina
TSH e T4 livre
Vitamina B12
Ácido fólico
Vitamina D (25-OH)
VDRL
Anti-HIV 1 e 2 (mediante consentimento do paciente)
Ressonância magnética de crânio (ou tomografia de crânio, se ressonância indisponível ou contraindicada)

Hipótese diagnóstica: declínio cognitivo a esclarecer (R41.8) / síndrome demencial (F03)

Observação: registrar MEEM (/meem) e funcionalidade (/katz). Rever medicações anticolinérgicas e sedativas. Investigar depressão (/gds15). Declínio rápido, idade de início precoce ou sinais focais: avaliação neurológica.`),

    exameGer("/quedas.ex", "Investigação de quedas e instabilidade · R29.6 / W19",
`Solicito:

Hemograma completo
Glicemia de jejum e hemoglobina glicada
Creatinina e ureia
Sódio, potássio, cálcio e magnésio
TSH e T4 livre
Vitamina B12
Vitamina D (25-OH)
Eletrocardiograma de repouso
Holter de 24 horas (se síncope, palpitação ou queda sem pródromo)

Hipótese diagnóstica: quedas de repetição / instabilidade postural (R29.6)

Observação: medir pressão arterial deitado e em pé (1 e 3 minutos) para hipotensão ortostática. Avaliar marcha (TUG), visão, pés e calçados. Rever medicações que aumentam o risco de quedas (benzodiazepínicos, antipsicóticos, anti-hipertensivos, hipoglicemiantes). Considerar densitometria óssea (/osteoporose.ex).`),

    exameGer("/delirium.ex", "Delirium — busca de causa precipitante · F05.9",
`Solicito:

Hemograma completo
PCR (proteína C reativa)
Glicemia
Sódio, potássio, cálcio e magnésio
Creatinina e ureia
TGO (AST), TGP (ALT) e bilirrubinas
TSH
Urina tipo I (EAS) e urocultura
Gasometria arterial (se dispneia ou rebaixamento)
Radiografia de tórax
Eletrocardiograma de repouso

Hipótese diagnóstica: delirium não sobreposto a demência / a esclarecer (F05.9)

Observação: CAM (/cam) positivo exige avaliação no mesmo dia. Buscar retenção urinária, fecaloma, dor, desidratação e medicações novas. Rebaixamento de consciência, sinais focais ou sinais vitais instáveis: emergência.`),

    exameGer("/osteoporose.ex", "Osteoporose — densitometria + investigação de causas secundárias · M81.0",
`Solicito:

Densitometria óssea de coluna lombar e fêmur proximal
Cálcio total e fósforo
Vitamina D (25-OH)
PTH
Fosfatase alcalina
Creatinina
TSH
Hemograma completo
Eletroforese de proteínas séricas (se fratura vertebral ou anemia)
Radiografia de coluna torácica e lombar em perfil (se perda de altura ≥ 4 cm ou dor dorsal)

Hipótese diagnóstica: osteoporose (M81.0) / risco de fratura

Observação: calcular o FRAX Brasil. Indicação de densitometria: mulher ≥ 65 anos, homem ≥ 70 anos, ou mais jovem com fator de risco ou fratura por fragilidade.`),

    exameGer("/anemia.idoso.ex", "Anemia no idoso — investigação inicial · D64.9",
`Solicito:

Hemograma completo com reticulócitos
Ferritina
Ferro sérico, transferrina e saturação de transferrina
Vitamina B12
Ácido fólico
Creatinina e ureia
TSH
PCR (proteína C reativa)
TGO (AST), TGP (ALT) e bilirrubinas
LDH
Eletroforese de proteínas séricas

Hipótese diagnóstica: anemia a esclarecer (D64.9)

Observação: anemia ferropriva no idoso exige investigação digestiva (EDA e colonoscopia), conforme condição clínica e expectativa de vida. Pancitopenia ou gamopatia na eletroforese: avaliação hematológica.`),

    exameGer("/sarcopenia.ex", "Sarcopenia e fragilidade — avaliação complementar · M62.84",
`Solicito:

Hemograma completo
Albumina
Creatinina e ureia
Glicemia de jejum e hemoglobina glicada
TSH
Vitamina D (25-OH)
Vitamina B12
PCR (proteína C reativa)
Testosterona total (homens)

Hipótese diagnóstica: sarcopenia (M62.84) / síndrome da fragilidade

Observação: confirmar com força de preensão palmar (homem < 27 kg, mulher < 16 kg) ou sentar e levantar 5 vezes (> 15 s). Gravidade: velocidade de marcha ≤ 0,8 m/s. Composição corporal por densitometria de corpo inteiro (DXA) se disponível.`),

    exameGer("/perdapeso.ex", "Perda de peso involuntária no idoso · R63.4",
`Solicito:

Hemograma completo
PCR (proteína C reativa) e VHS
Glicemia de jejum e hemoglobina glicada
Creatinina, ureia, sódio, potássio e cálcio
TGO (AST), TGP (ALT), gama-GT, fosfatase alcalina e bilirrubinas
Albumina e proteínas totais
TSH e T4 livre
Ferritina e vitamina B12
Urina tipo I (EAS)
Pesquisa de sangue oculto nas fezes, método imunoquímico
Anti-HIV 1 e 2 (mediante consentimento do paciente)
Radiografia de tórax
Ultrassonografia de abdome total

Hipótese diagnóstica: perda de peso anormal (R63.4)

Observação: perda ≥ 5% do peso em 6 a 12 meses. Avaliar saúde bucal, deglutição, depressão (/gds15), cognição (/meem), isolamento social e medicações anorexígenas. Registrar MAN (/man).`),

    exameGer("/incontinencia.ex", "Incontinência urinária no idoso · R32 / N39.4",
`Solicito:

Urina tipo I (EAS)
Urocultura
Glicemia de jejum e hemoglobina glicada
Creatinina e ureia
Cálcio total
Vitamina B12
Ultrassonografia de vias urinárias com medida de resíduo pós-miccional
PSA total (homens, se indicado)

Hipótese diagnóstica: incontinência urinária (R32)

Observação: diário miccional de 3 dias. Resíduo pós-miccional elevado sugere retenção com transbordamento: rever anticolinérgicos, opioides e obstrução prostática. Excluir fecaloma e delirium.`),

    exameGer("/ortostatica.ex", "Hipotensão ortostática e síncope no idoso · I95.1",
`Solicito:

Hemograma completo
Glicemia de jejum e hemoglobina glicada
Creatinina e ureia
Sódio e potássio
Vitamina B12
TSH
Eletrocardiograma de repouso
Holter de 24 horas
Ecocardiograma transtorácico (se sopro, insuficiência cardíaca ou síncope de esforço)

Hipótese diagnóstica: hipotensão ortostática (I95.1)

Observação: queda ≥ 20 mmHg na sistólica ou ≥ 10 mmHg na diastólica em até 3 minutos de pé. Rever anti-hipertensivos, diuréticos, alfabloqueadores, antidepressivos e antiparkinsonianos. Pesquisar neuropatia autonômica (diabetes, Parkinson).`),

    exameGer("/polifarmacia.ex", "Polifarmácia — segurança laboratorial antes de ajustar doses · Z79.8",
`Solicito:

Hemograma completo
Creatinina e ureia
Sódio, potássio e magnésio
TGO (AST), TGP (ALT) e gama-GT
Glicemia de jejum
TSH
Níveis séricos de fármacos de faixa terapêutica estreita em uso (digoxina, lítio, fenitoína, ácido valproico), se aplicável
Eletrocardiograma de repouso (intervalo QT)

Indicação: revisão de polifarmácia e ajuste de doses (Z79.8)

Observação: calcular a função renal estimada (/clcr). Revisar critérios de Beers e STOPP/START (/desprescricao). Atenção a hiponatremia com ISRS e diuréticos e a QT longo com associações.`),

    // =========================================================================
    // 03.2. GERIATRIA · TRATAMENTOS (janela rápida: Enter insere; resumo clínico opcional)
    // =========================================================================
    tratamentoGer("/vitd", "Deficiência de vitamina D — colecalciferol ataque 8 semanas + manutenção",
`Deficiência de vitamina D no idoso (25-OH abaixo de 20 ng/mL; insuficiência entre 20 e 30). No idoso e em quem tem osteoporose ou quedas, a meta é ≥ 30 ng/mL. Ataque por 8 semanas e depois manutenção. Repetir 25-OH em 3 meses. Cautela com hipercalcemia, sarcoidose e litíase renal.`,
`Uso oral

{note}{formmenu: name=Esquema; default=Ataque 8 semanas + manutenção (deficiência); Somente manutenção (insuficiência ou prevenção)}{endnote}{if: Esquema contains 'Ataque'}1. Colecalciferol (vitamina D3) 50.000 UI ........ 8 cápsulas
   Tomar 1 cápsula por semana, após o almoço, por 8 semanas.

2. Colecalciferol (vitamina D3) 7.000 UI ........ 12 cápsulas
   Após o término do item 1, tomar 1 cápsula por semana, de uso contínuo.{else}1. Colecalciferol (vitamina D3) 7.000 UI ........ 12 cápsulas
   Tomar 1 cápsula por semana, após o almoço, de uso contínuo.{endif}

Orientações:
- Tomar junto a uma refeição com alguma gordura, para melhor absorção.
- Manter cálcio na alimentação (leite e derivados, vegetais verde-escuros).
- Repetir a dosagem de vitamina D em 3 meses.`),

    tratamentoGer("/b12", "Deficiência de vitamina B12 — reposição oral ou intramuscular",
`Deficiência de vitamina B12 no idoso: comum por gastrite atrófica, uso crônico de IBP ou metformina. Pode causar anemia macrocítica, neuropatia, alteração de marcha e declínio cognitivo. A reposição oral em dose alta é eficaz mesmo com má absorção; intramuscular se sintomas neurológicos importantes ou falha da via oral. Repetir B12 e hemograma em 2 a 3 meses.`,
`{note}{formmenu: name=Via; default=Oral (sublingual); Intramuscular}{endnote}{if: Via contains 'Intramuscular'}Uso intramuscular

1. Cianocobalamina 1.000 mcg/mL, solução injetável ........ 10 ampolas
   Aplicar 1 ampola por via intramuscular em dias alternados por 2 semanas, depois 1 ampola por semana por 4 semanas e, a seguir, 1 ampola por mês.{else}Uso oral

1. Mecobalamina 1.000 mcg, sublingual ........ 60 comprimidos
   Dissolver 1 comprimido sob a língua, 1 vez ao dia, por 60 dias; depois manter conforme dosagem de controle.{endif}

Orientações:
- Repetir hemograma e vitamina B12 em 2 a 3 meses.
- Avisar se formigamento, desequilíbrio ou esquecimento piorarem.`),

    tratamentoGer("/osteoporose", "Osteoporose — bisfosfonato oral + cálcio + vitamina D (escolha na janela)",
`Osteoporose (T-score ≤ -2,5, fratura por fragilidade ou FRAX de alto risco). Bisfosfonato oral é 1ª linha. Contraindicado se ClCr < 35 mL/min, hipocalcemia ou incapacidade de ficar em pé por 30 minutos. Corrigir vitamina D antes (/vitd). Avaliação odontológica antes de iniciar. Reavaliar com densitometria em 2 anos e considerar pausa após 5 anos de uso se risco baixo. Prevenção de quedas é parte do tratamento (/quedas).`,
`Uso oral

{note}{formmenu: name=Bisfosfonato; default=Alendronato 70 mg semanal; Risedronato 150 mg mensal}{endnote}{if: Bisfosfonato contains 'Risedronato'}1. Risedronato de sódio 150 mg ........ 3 comprimidos
   Tomar 1 comprimido 1 vez por mês, sempre no mesmo dia, em jejum, com 1 copo cheio de água. Permanecer sentado ou em pé e sem comer por 30 minutos.{else}1. Alendronato de sódio 70 mg ........ 12 comprimidos
   Tomar 1 comprimido 1 vez por semana, sempre no mesmo dia, em jejum, com 1 copo cheio de água. Permanecer sentado ou em pé e sem comer por 30 minutos.{endif}

2. Carbonato de cálcio 1.250 mg (500 mg de cálcio elementar) ........ 60 comprimidos
   Tomar 1 comprimido após o almoço, somente se a alimentação tiver pouco cálcio. Não tomar junto com o item 1.

3. Colecalciferol (vitamina D3) 7.000 UI ........ 12 cápsulas
   Tomar 1 cápsula por semana, após uma refeição, de uso contínuo.

Orientações:
- Não deitar após tomar o bisfosfonato; avisar se dor ao engolir ou azia forte.
- Alimentação com cálcio: leite, iogurte, queijo e vegetais verde-escuros.
- Exercícios de força e equilíbrio; prevenção de quedas em casa.
- Avisar o dentista que usa este remédio antes de extrações ou implantes.`),

    tratamentoGer("/demencia", "Demência (Alzheimer) — donepezila ou memantina com titulação (escolha na janela)",
`Doença de Alzheimer. Inibidor da colinesterase (donepezila) nas fases leve a moderada; memantina na moderada a grave, isolada ou associada. Donepezila: náusea, diarreia, insônia e sonhos vívidos (preferir tomar pela manhã se ocorrerem), bradicardia e síncope — ECG antes se FC < 60 ou distúrbio de condução. Memantina: tontura, cefaleia, confusão; ClCr 5 a 29 mL/min, máximo 10 mg/dia. Reavaliar resposta em 3 a 6 meses (MEEM, funcionalidade, comportamento). Conferir a exigência de receita na farmácia.`,
`Uso oral

{note}{formmenu: name=Medicamento; default=Donepezila; Memantina}{endnote}{if: Medicamento contains 'Memantina'}1. Cloridrato de memantina 10 mg ........ 60 comprimidos
   Semana 1: 1/2 comprimido (5 mg) pela manhã. Semana 2: 1/2 comprimido de 12 em 12 horas. Semana 3: 1 comprimido pela manhã e 1/2 à noite. A partir da semana 4: 1 comprimido de 12 em 12 horas, de uso contínuo.{else}1. Cloridrato de donepezila 5 mg ........ 30 comprimidos
   Tomar 1 comprimido à noite por 4 a 6 semanas. Se bem tolerado, passar para 10 mg à noite, de uso contínuo.{endif}

Orientações:
- O cuidador deve supervisionar a tomada.
- Avisar se tontura, desmaio, pulso lento, vômitos ou perda de apetite.
- Manter atividade física, estímulo cognitivo e convívio social.
- Retorno em 6 a 8 semanas para avaliar tolerância.`),

    tratamentoGer("/depressao", "Depressão no idoso — sertralina ou escitalopram em dose baixa (escolha na janela)",
`Depressão no idoso (GDS-15 ≥ 6 com confirmação clínica). ISRS é 1ª linha: começar com metade da dose do adulto e aumentar devagar. Resposta em 4 a 8 semanas; manter por pelo menos 12 meses após remissão. Dosar sódio em 2 a 4 semanas (hiponatremia/SIADH). ISRS aumenta risco de quedas e de sangramento com AAS/anticoagulante. Escitalopram: máximo 10 mg/dia acima de 65 anos (QT). Avaliar risco de suicídio. Receita de controle especial (C1) em 2 vias.`,
`Uso oral

{note}{formmenu: name=Antidepressivo; default=Sertralina; Escitalopram}{endnote}{if: Antidepressivo contains 'Escitalopram'}1. Oxalato de escitalopram 10 mg ........ 30 comprimidos
   Tomar 1/2 comprimido (5 mg) pela manhã por 2 semanas; depois 1 comprimido (10 mg) pela manhã.{else}1. Cloridrato de sertralina 50 mg ........ 30 comprimidos
   Tomar 1/2 comprimido (25 mg) pela manhã por 1 a 2 semanas; depois 1 comprimido (50 mg) pela manhã.{endif}

Orientações:
- O efeito começa em 2 a 4 semanas; não suspender por conta própria.
- Pode haver enjoo leve nos primeiros dias.
- Avisar se confusão, sonolência excessiva, quedas ou piora do humor.
- Coletar exame de sódio em 2 a 4 semanas.
- Retorno em 4 semanas.`),

    tratamentoGer("/dor.idoso", "Dor crônica no idoso — paracetamol/dipirona + tópico, sem anti-inflamatório oral",
`Dor crônica (osteoartrite, lombalgia) no idoso. Paracetamol em horário fixo é a base (máximo 3 g/dia no idoso; 2 g/dia se hepatopatia ou etilismo). Dipirona é alternativa. Evitar anti-inflamatório oral (Beers: sangramento digestivo, piora renal e de insuficiência cardíaca); o tópico é seguro. Evitar relaxantes musculares (anticolinérgicos, sedativos). Associar exercício e fisioterapia.`,
`Uso oral

{note}{formmenu: name=Analgésico; default=Paracetamol; Dipirona}{endnote}{if: Analgésico contains 'Dipirona'}1. Dipirona 500 mg ........ 40 comprimidos
   Tomar 1 comprimido de 6 em 6 horas, se dor.{else}1. Paracetamol 500 mg ........ 60 comprimidos
   Tomar 1 a 2 comprimidos de 8 em 8 horas, se dor. Máximo de 6 comprimidos (3 g) por dia.{endif}

Uso tópico

2. Diclofenaco dietilamônio 11,6 mg/g, gel (Cataflam Emulgel, genérico) ........ 1 bisnaga
   Aplicar uma fina camada na articulação dolorida, de 8 em 8 horas, por até 14 dias.

Orientações:
- Não tomar outros remédios para dor ou febre sem orientação (risco de dose dupla de paracetamol).
- Calor local por 15 minutos e exercícios orientados.
- Retorno em 4 a 6 semanas.`),

    tratamentoGer("/bexiga", "Bexiga hiperativa / incontinência de urgência — mirabegrona + treino vesical",
`Incontinência de urgência / bexiga hiperativa no idoso. Primeiro: treino vesical, micção programada, reduzir cafeína e líquidos à noite, tratar constipação. Antimuscarínicos (oxibutinina, tolterodina) são Beers por efeito anticolinérgico (confusão, constipação, retenção): preferir mirabegrona. Mirabegrona pode elevar a pressão arterial: evitar se HAS grave não controlada. Excluir infecção e retenção antes (/incontinencia.ex).`,
`Uso oral

1. Mirabegrona 25 mg (Myrbetric) ........ 30 comprimidos
   Tomar 1 comprimido ao dia, de uso contínuo. Reavaliar em 8 semanas; pode subir para 50 mg ao dia.

Orientações:
- Urinar em horários programados (a cada 2 a 3 horas), mesmo sem vontade.
- Reduzir café, chá preto, refrigerante e álcool; beber menos líquido 2 horas antes de deitar.
- Exercícios de fortalecimento do assoalho pélvico.
- Medir a pressão arterial nas primeiras semanas.
- Retorno em 8 semanas.`),

    tratamentoGer("/desmame.bzd", "Desmame gradual de benzodiazepínico (redução de 25% a cada 4 semanas)",
`Desprescrição de benzodiazepínico no idoso (Beers: quedas, fraturas, déficit cognitivo, delirium, acidentes). Redução gradual de no máximo 25% da dose a cada 4 semanas (diretriz conjunta de desmame de benzodiazepínicos, 2025: 5 a 10% a cada 2 a 4 semanas, nunca acima de 25% em 2 semanas); se houver sintomas de abstinência, alongar ou pausar a etapa. Não suspender abruptamente (risco de convulsão). Associar higiene do sono e terapia cognitivo-comportamental para insônia (/sono). Receita de controle especial (B1) se mantido.`,
`DESMAME DE {formtext: name=Benzodiazepínico em uso; default=Clonazepam 2 mg}
Dose atual: {formtext: name=Dose atual; default=1 comprimido à noite}

- Semanas 1 a 4: reduzir para 3/4 da dose atual.
- Semanas 5 a 8: reduzir para 1/2 da dose atual.
- Semanas 9 a 12: reduzir para 1/4 da dose atual.
- Semanas 13 a 16: 1/4 da dose em noites alternadas.
- A partir da semana 17: suspender.

Orientações:
- Ansiedade, insônia ou irritabilidade leves nas primeiras noites de cada redução são esperadas e passam.
- Se os sintomas forem fortes, manter a dose da etapa por mais 2 a 4 semanas antes de reduzir de novo.
- Não tomar bebida alcoólica. Não suspender de uma vez.
- Seguir as orientações de higiene do sono.
- Retorno em 4 semanas.`),

    tratamentoGer("/sarcopenia", "Sarcopenia — proteína, exercício resistido e vitamina D",
`Sarcopenia (perda de força e massa muscular; SARC-F ≥ 4 confirmado por preensão palmar ou sentar e levantar). Base do tratamento: exercício resistido progressivo 2 a 3 vezes por semana e proteína de 1,0 a 1,2 g/kg/dia (1,2 a 1,5 g/kg/dia em doença aguda ou desnutrição), distribuída em 25 a 30 g por refeição. Repor vitamina D se deficiente (/vitd). Cautela com proteína se ClCr < 30 mL/min. Avaliar desnutrição (/man).`,
`{formtoggle: name=Incluir suplemento proteico; default=yes}Uso oral

1. Proteína do soro do leite (whey protein) ........ 1 pote
   Tomar 1 dose (cerca de 25 g de proteína) por dia, diluída em leite, iogurte ou água, preferencialmente após o exercício ou no café da manhã.

{endformtoggle}Orientações:
- Proteína em todas as refeições: ovos, carnes, frango, peixe, leite, iogurte, queijo, feijão.
- Exercícios de força (musculação ou elástico) 2 a 3 vezes por semana, com orientação profissional.
- Caminhada e exercícios de equilíbrio nos outros dias.
- Tomar sol 15 minutos por dia, braços e pernas expostos, fora do horário de pico.
- Retorno em 3 meses para reavaliar força e peso.`),

    // =========================================================================
    // 03.3. GERIATRIA · ORIENTAÇÕES AO PACIENTE E CUIDADOR
    // =========================================================================
    {
      shortcut: "/sono",
      label: "Higiene do sono para o idoso (sem remédio para dormir)",
      folder: GPT,
      text:
`HIGIENE DO SONO

- Deitar e levantar sempre no mesmo horário, inclusive nos fins de semana.
- Usar a cama só para dormir; se não pegar no sono em 20 minutos, levantar, fazer algo calmo com pouca luz e voltar quando tiver sono.
- Evitar cochilos longos de dia (no máximo 30 minutos, antes das 15 horas).
- Tomar sol e caminhar pela manhã.
- Evitar café, chá preto, chimarrão e refrigerante após as 14 horas, e álcool à noite.
- Jantar leve, pelo menos 2 horas antes de deitar; menos líquido à noite.
- Quarto escuro, silencioso e com temperatura agradável; sem televisão ou celular na cama.
- Não usar remédio para dormir por conta própria: muitos aumentam o risco de quedas e confusão.`
    },
    {
      shortcut: "/vacinas.idoso",
      label: "Calendário de vacinas do idoso (60 anos ou mais)",
      folder: GPT,
      text:
`VACINAS RECOMENDADAS (60 ANOS OU MAIS)

- Gripe (influenza): 1 dose todo ano.
- Covid-19: conforme calendário vigente do Ministério da Saúde.
- Pneumonia (pneumocócica conjugada e polissacarídica): conforme esquema orientado pelo médico.
- Herpes-zóster (cobreiro), vacina recombinante: 2 doses com intervalo de 2 meses.
- Difteria, tétano e coqueluche (dTpa): reforço a cada 10 anos.
- Hepatite B: 3 doses, se não vacinado.
- Vírus sincicial respiratório (VSR): 1 dose, conforme indicação médica.

Leve sua carteira de vacinação no próximo retorno. Algumas vacinas estão disponíveis no SUS e outras apenas na rede privada.`
    },
    {
      shortcut: "/cuidador",
      label: "Orientações ao cuidador do idoso dependente",
      folder: GPT,
      text:
`ORIENTAÇÕES AO CUIDADOR

- Manter rotina fixa de horários para refeições, remédios, banho e sono.
- Oferecer água várias vezes ao dia, mesmo sem sede.
- Dar os remédios conforme a receita, com organizador semanal; não acrescentar remédios sem orientação.
- Mudar a posição na cama a cada 2 horas se o paciente ficar acamado e observar vermelhidão na pele.
- Estimular o paciente a fazer sozinho o que ainda consegue (comer, vestir-se, caminhar).
- Conversar, ler, ouvir música e manter contato com a família.
- Cuidar também de você: dividir tarefas, descansar e pedir ajuda quando precisar.

Procure atendimento se houver confusão de início súbito, queda, febre, recusa de líquidos ou alimentos, falta de ar ou muita sonolência.`
    },
    {
      shortcut: "/urgencia.idoso",
      label: "Sinais de alarme no idoso — quando procurar emergência",
      folder: GPT,
      text:
`PROCURE ATENDIMENTO DE EMERGÊNCIA SE:
- Confusão mental, agitação ou sonolência de início súbito
- Queda com batida na cabeça, dor forte ou dificuldade para andar depois
- Fraqueza ou dormência de um lado do corpo, boca torta ou dificuldade para falar
- Falta de ar, dor no peito ou desmaio
- Febre, especialmente com confusão ou falta de ar
- Recusa de líquidos ou alimentos por mais de 1 dia, ou pouca urina

AVISE SEU MÉDICO E ANTECIPE O RETORNO SE:
- Quedas novas ou medo de cair
- Perda de peso ou de apetite
- Esquecimento que piorou
- Tontura ao levantar
- Perda de urina que começou recentemente`
    },
    {
      shortcut: "/ortostatica",
      label: "Hipotensão ortostática — orientações (tontura ao levantar)",
      folder: GPT,
      text:
`TONTURA AO LEVANTAR (HIPOTENSÃO ORTOSTÁTICA)

- Levantar devagar, em 3 tempos: sentar na cama, esperar 1 minuto com as pernas para fora, depois ficar em pé apoiado.
- Antes de levantar, mexer os pés e cruzar as pernas algumas vezes.
- Beber de 1,5 a 2 litros de líquidos por dia, se não houver restrição médica.
- Evitar banhos muito quentes e longos, e ficar parado em pé por muito tempo.
- Refeições menores e mais vezes ao dia; evitar álcool.
- Elevar a cabeceira da cama.
- Não suspender nem mudar remédios de pressão por conta própria: trazer a lista no retorno.
- Se tontura forte ou desmaio, sentar ou deitar imediatamente e avisar o médico.`
    },

    // =========================================================================
    // 04. PRESCRIÇÕES, ATESTADOS & DOCUMENTOS
    // =========================================================================
    {
      shortcut: "/receita",
      label: "Estrutura de Receituário Médico",
      folder: "04. Prescrições, Atestados & Documentos",
      text:
`RECEITUÁRIO MÉDICO

Paciente: {formtext: name=Nome do Paciente}

{formmenu: name=Modalidade; default=USO INTERNO:; USO CONTÍNUO:; USO TÓPICO:}

1. {cursor}


Data: {time: DD/MM/YYYY}
{import: /assinatura}`
    },
    {
      shortcut: "/atestado",
      label: "Atestado Médico (com Dias de Afastamento e CID Opcional)",
      folder: "04. Prescrições, Atestados & Documentos",
      text:
`ATESTADO MÉDICO

Atesto, para os devidos fins, que o(a) Sr.(a) {formtext: name=Nome do Paciente}{formtoggle: name=Incluir CPF/RG; default=no}, portador(a) do documento {formtext: name=CPF/RG; default=000.000.000-00}{endformtoggle}, foi atendido(a) em consulta médica nesta data ({time: DD/MM/YYYY}), necessitando de {formmenu: name=Período de Afastamento; default=1 (um) dia de afastamento de suas atividades laborais/escolares na data de hoje; 2 (dois) dias de afastamento de suas atividades a partir desta data; 3 (três) dias de afastamento de suas atividades a partir desta data; 5 (cinco) dias de afastamento de suas atividades a partir desta data; 7 (sete) dias de afastamento de suas atividades a partir desta data; 14 (quatorze) dias de afastamento de suas atividades a partir desta data; dispensa de suas atividades no período da consulta médica realizada hoje}.
{formtoggle: name=Incluir CID-10 (com autorização do paciente); default=no}
CID-10: {formtext: name=CID-10; default=K29 / K21 / Z00.0} (Autorizado pelo(a) paciente).{endformtoggle}

Data: {time: D [de] MMMM [de] YYYY}.

{import: /assinatura}`
    },
    {
      shortcut: "/relatorio",
      label: "Relatório / Laudo Médico Detalhado",
      folder: "04. Prescrições, Atestados & Documentos",
      text:
`RELATÓRIO MÉDICO

Paciente: {formtext: name=Nome do Paciente}
Idade: {formtext: name=Idade; default=}

Declaro, para os devidos fins, que o(a) paciente acima identificado(a) encontra-se sob acompanhamento médico em {formmenu: name=Especialidade; default=Gastroenterologia e Clínica Médica; Geriatria e Clínica Médica; Clínica Médica}, apresentando o seguinte quadro clínico:

• Histórico Clínico e Exames Complementares:
{formparagraph: name=Resumo Clínico; default=Paciente em seguimento regular, com diagnóstico confirmado por avaliação clínica e exames complementares.}

• Diagnóstico(s) / CID-10: {formtext: name=CID-10; default=K21 / K58 / I10}

• Conduta Terapêutica e Recomendações:
{formparagraph: name=Conduta e Recomendações; default=Necessita manter tratamento farmacológico contínuo e acompanhamento especializado periódico.}

Coloco-me à disposição para quaisquer esclarecimentos adicionais que se façam necessários.

Data: {time: D [de] MMMM [de] YYYY}.

{import: /assinatura}`
    },
    {
      shortcut: "/encaminhamento",
      label: "Guia de Encaminhamento / Solicitação de Parecer",
      folder: "04. Prescrições, Atestados & Documentos",
      text:
`ENCAMINHAMENTO MÉDICO / SOLICITAÇÃO DE PARECER

Ao(À) Ilmo.(a) Colega Especialista em: {formtext: name=Especialidade de Destino; default=Cirurgia do Aparelho Digestivo / Cardiologia / Nutrição}

Prezado(a) Colega,

Encaminho para avaliação e conduta especializada o(a) paciente {formtext: name=Nome do Paciente}, {formtext: name=Idade; default=} anos, em acompanhamento por {formtext: name=Hipótese / Diagnóstico; default=quadro gastroenterológico / clínico}.

• Resumo Clínico e Exames Realizados:
{formparagraph: name=Resumo do Caso; default=Paciente apresenta quadro clínico descrito acima, já submetido à avaliação inicial.}

• Medicações em uso atual: {formtext: name=Medicações em Uso; default=Conforme receita em anexo}

Desde já agradeço a atenção e aguardo contra-referência.

Atenciosamente,
Data: {time: DD/MM/YYYY}
{import: /assinatura}`
    },
    {
      shortcut: "/assinatura",
      label: "Assinatura Médica Padrão (Usada nos Documentos)",
      folder: "04. Prescrições, Atestados & Documentos",
      text:
`__________________________________________
Dr. Roberto Willamy Arcanjo Rego Filho
Clínica Médica · Gastroenterologia · Geriatria
CRM: _______________ | RQE: _______________`
    },

    // =========================================================================
    // 05. COMUNICAÇÃO & USO PROFISSIONAL GERAL
    // =========================================================================
    {
      shortcut: "/msg-exames",
      label: "Mensagem Rápida (WhatsApp / E-mail) — Retorno de Exames",
      folder: "05. Comunicação & Uso Geral",
      text:
`Olá, {formtext: name=Nome do Paciente}! Tudo bem?

Avaliei os resultados dos seus exames enviados. {formmenu: name=Resultado Geral; default=De forma geral, os resultados estão dentro do esperado e sem alterações preocupantes!; Identifiquei alguns pontos que precisam de ajuste simples na nossa conduta (como reposição vitamínica/ajuste de dose), sem motivo para preocupação.; Gostaria de revisar alguns detalhes com você em consulta de retorno para ajustarmos seu tratamento da melhor forma.}

{formparagraph: name=Orientação Específica; default=Mantenha as medicações e orientações conforme combinamos na consulta.}{cursor}

Atenciosamente,`
    },
    {
      shortcut: "/msg-retorno",
      label: "Mensagem Rápida (WhatsApp / E-mail) — Orientações Pós-Consulta",
      folder: "05. Comunicação & Uso Geral",
      text:
`Olá, {formtext: name=Nome do Paciente}!

Segue o resumo das orientações da nossa consulta de hoje ({time: DD/MM/YYYY}):
1. Seguir a receita médica e as orientações dietéticas entregues;
2. Realizar os exames solicitados e agendar seu retorno assim que estiver com os resultados em mãos;
3. Em caso de dúvidas ou sintomas de alarme, entre em contato.

Melhoras e excelente semana!{cursor}`
    },
    {
      shortcut: "/preencher-form",
      label: "Automação de Formulário com Tecla Tab ({key: tab})",
      folder: "05. Comunicação & Uso Geral",
      text: `{formtext: name=Campo 1; default=Consulta Clínica}{key: tab}{formtext: name=Campo 2; default=Gastroenterologia / Geriatria}`
    },
    {
      shortcut: "/hoje",
      label: "Data de Hoje (DD/MM/AAAA)",
      folder: "05. Comunicação & Uso Geral",
      text: `{time: DD/MM/YYYY}`
    }
  ];

  // ---- Atualização automática da biblioteca padrão ----
  // Ao subir LIBRARY_VERSION, acrescente em LIBRARY_HISTORY as impressões digitais (fingerprint) de todos os
  // atalhos padrão da versão que está saindo. Um atalho salvo pelo médico só é trocado pela versão nova se for
  // idêntico a algum padrão antigo — ou seja, se nunca foi editado. Edições pessoais nunca são sobrescritas.
  const LIBRARY_VERSION = 6;
  const LIBRARY_HISTORY = new Set(
    // v2 (até nov/2026), v3, v4 e v5 (dez/2026)
    ["6d812a22", "f9d80078", "fb0a3f67", "a112b12b", "e320ef5c", "550d5995", "504191bc", "d61ab3a1", "c44cc1a7", "c464183b", "b558bcff", "15bd1bbd", "e11c3ba9", "7ff27384", "ff8c3fac", "2e31008e", "e609bc72", "5d5cd122", "3754831c", "ad71171d", "6f4985ee", "80b2e302", "52633c90", "bd9bea6d", "791ce4d1", "853dbd9a", "70457424", "cbaf5300", "5de9d425", "44ae9006", "fd2812a0", "9606cd9f", "32365e3c", "8a9f00ba", "18209124", "0fc998aa", "0f3cb0bf", "c502fa7d", "bc2ada3c", "1abaa073", "4b7e39ea", "0720dac9", "306e9c97", "cbd86e9c", "bb883fe6", "87372606", "acad6114", "4f93e135", "0c6e9abf", "1112dd90", "1ea13913", "2a86a28a", "3a9e0e61", "1fe59a9f", "594d32bd", "95298569", "3b9bc215", "a3defb09", "f9cc9b10", "b5a88d8a", "3a2c12c9", "444077f9", "775ca213", "acbc0c81", "8dfac216", "97e06efa", "8f2884ce", "1618cb31", "6aeec46c", "a7754c6e", "e82e68cb", "be52fcfa", "9db94d06", "a09c9c6e", "2b7dd7bb", "152065b3", "1fb447f0", "71a445f1", "4ecb2235", "93b8af2e", "9f89148a", "b071efc5", "c387e626", "0c35f6dc", "139801f9", "5e51fdaa", "c5709b6a", "18dacaaf", "26887426", "009480dd", "218d94b7", "91ef959c", "f727cb14", "afe87649", "29bb5581", "6ade050c", "c0d92728", "f55d64eb", "ef5d4cff", "97d85bd6", "f28facae", "b96ccbb3", "c3b5ba18", "74e4c9d1", "5a3cf888", "53813347", "3ee6ea51", "47ae76f8", "a0755ff5", "cf6bacd6", "6994a0ad", "98d982ba", "729e4c44", "0d4ca6eb", "c5db64b7", "9a80e17a", "905739e4", "72bc5615", "2090cb27", "6e34e881", "1af9bcd8", "48ab75bd", "befbc589", "682db346", "8675780f", "64537cae", "0f1daf7e", "856bd1f7", "3d29591a", "4a28f97d", "e4cc48f5", "7cce6d12", "886b2db2", "96987b56", "ec9a6cdb", "7d94f097", "3fcf6338", "5d3a0bac", "cfedfca2", "bde41c2b", "bc632703", "2109951d", "a4a1fc71", "a352f022", "b148aadc", "dbab8925", "73f42227", "7a1bb1b5", "ed7c7af8", "2affd274", "6d131c40", "76680135", "0b9b7323", "8e0c3519", "87679374", "cb8a8373", "7dc2cdda", "9c56de7c", "6e9f8ee7", "34c253fa", "5aa561f8", "f89f8c91", "3f61596e", "ea45d86d", "51df4ae3", "7f9d28c7", "76e6c7eb"]
  );

  function fingerprint(s) {
    const str = [s.shortcut, s.label, s.folder, s.text].join("");
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h.toString(16).padStart(8, "0");
  }

  // Recebe a lista salva e o mapa de excluídos; devolve a lista atualizada e um resumo do que mudou.
  // addMissing=false só revisa os padrões antigos (usado após cada sincronização, para que um computador que ainda
  // tenha a versão antiga na nuvem não traga o texto velho de volta).
  function upgradeLibrary(list, deleted = {}, { addMissing = true, now = Date.now() } = {}) {
    const snippets = (list ?? []).slice();
    const result = { snippets, added: [], updated: [], kept: [] };
    for (const st of MEDICAL_STARTERS) {
      const idx = snippets.findIndex((x) => x && x.shortcut === st.shortcut);
      if (idx < 0) {
        if (!addMissing) continue;
        // o médico excluiu (pelo código ou pelo identificador): não traz de volta
        if (deleted[`sc:${st.shortcut.toLowerCase()}`] || deleted[`starter_${st.shortcut.replace(/[^a-z0-9]/gi, "")}`]) continue;
        snippets.push({
          id: `starter_${st.shortcut.replace(/[^a-z0-9]/gi, "")}`,
          ...st,
          fav: false,
          created: 2000 + LIBRARY_VERSION,
          edited: 2000 + LIBRARY_VERSION,
        });
        result.added.push(st.shortcut);
        continue;
      }
      const cur = snippets[idx];
      if (fingerprint(cur) === fingerprint(st)) continue;
      const untouched = !cur.rich && (LIBRARY_HISTORY.has(fingerprint(cur)) || (cur.edited ?? 0) < 1e9);
      if (untouched) {
        // Carimbo atual para que a versão nova vença a antiga na sincronização entre computadores
        snippets[idx] = { ...cur, label: st.label, folder: st.folder, text: st.text, edited: now };
        result.updated.push(st.shortcut);
      } else {
        result.kept.push(st.shortcut);
      }
    }
    return result;
  }

  // ---- Sincronização: identificadores únicos e mescla por identificador ----
  const stampOf = (s) => s?.edited ?? s?.created ?? 0;
  const codeKey = (s) => {
    const c = String(s?.shortcut ?? "").trim().toLowerCase();
    return c && c !== "/" ? `sc:${c}` : "";
  };

  // Atalhos que ficaram com o mesmo identificador (versões antigas da mescla criavam uma cópia a cada
  // renomeação): o mais recente mantém o identificador, os outros ganham um derivado do código (igual em
  // todos os computadores) e as cópias sem código ("/") são descartadas.
  function repairIds(list) {
    const groups = new Map();
    for (const s of list ?? []) {
      if (!s) continue;
      if (!groups.has(s.id)) groups.set(s.id, []);
      groups.get(s.id).push(s);
    }
    const out = [];
    let changed = false;
    for (const [id, g] of groups) {
      if (g.length === 1) { out.push(g[0]); continue; }
      changed = true;
      g.sort((a, b) => stampOf(b) - stampOf(a) || String(a.shortcut).localeCompare(String(b.shortcut)));
      out.push(g[0]);
      for (const s of g.slice(1)) {
        if (!codeKey(s)) continue;
        out.push({ ...s, id: `${id}_${fingerprint({ shortcut: s.shortcut, label: "", folder: "", text: "" })}` });
      }
    }
    return { list: out, changed };
  }

  // Mescla a lista local com a da nuvem. Cada atalho é casado pelo identificador (renomear o código não
  // cria cópia); depois, entre identificadores diferentes com o mesmo código, fica o mais recente.
  // keepIds: rascunhos abertos no editor que não podem sumir mesmo em branco.
  function mergeLists(local, localDel, remote, remoteDel, { keepIds = [], isBlank = () => false } = {}) {
    const deleted = { ...(localDel ?? {}) };
    for (const [k, at] of Object.entries(remoteDel ?? {})) deleted[k] = Math.max(deleted[k] ?? 0, at);
    const keep = new Set(keepIds);
    const byId = new Map();
    for (const s of [...repairIds(local).list, ...repairIds(remote).list]) {
      if (!s || (isBlank(s) && !keep.has(s.id))) continue;
      const have = byId.get(s.id);
      if (!have || stampOf(s) > stampOf(have)) byId.set(s.id, s);
    }
    const byCode = new Map();
    const result = [];
    for (const s of byId.values()) {
      const k = codeKey(s);
      if (!k) { result.push(s); continue; }
      const have = byCode.get(k);
      if (!have || stampOf(s) > stampOf(have)) byCode.set(k, s);
    }
    result.push(...byCode.values());
    const snippets = result.filter((s) => {
      if (keep.has(s.id)) return true;
      const k = codeKey(s);
      const delAt = Math.max(deleted[s.id] ?? 0, k ? (deleted[k] ?? 0) : 0);
      return delAt < stampOf(s);
    });
    return { snippets, deleted };
  }

  root.MEDICAL_STARTERS = MEDICAL_STARTERS;
  root.ARCANJO_LIBRARY = { version: LIBRARY_VERSION, fingerprint, upgrade: upgradeLibrary, repairIds, merge: mergeLists };
})(typeof globalThis !== "undefined" ? globalThis : this);
