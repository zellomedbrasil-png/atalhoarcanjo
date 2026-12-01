// Compila a extensão Atalhos Arcanjo em dist/chrome (Chrome, Edge, Brave, Opera) e dist/firefox a partir de src/,
// gera index.html para hospedagem web (Vercel / Netlify) e pacotes .zip prontos para download.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { execSync } from "node:child_process";

const base = JSON.parse(readFileSync("manifest.base.json", "utf8"));

// Lista de códigos da biblioteca padrão para o content script saber que /dr é início de /drge mesmo se a lista salva estiver incompleta
globalThis.window = globalThis;
await import("./src/medical-starters.js");
const libCodes = [...new Set((globalThis.MEDICAL_STARTERS ?? []).map((s) => s.shortcut).filter(Boolean))];
const guardJs = `// Gerado por build.mjs a partir de medical-starters.js\nglobalThis.ARCANJO_PREFIX_GUARD = ${JSON.stringify(libCodes)};\n`;
base.content_scripts = base.content_scripts.map((c) => (c.js.includes("content.js") ? { ...c, js: c.js.flatMap((f) => (f === "content.js" ? ["prefix-guard.js", f] : [f])) } : c));

const targets = {
  chrome: {
    ...base,
    background: { service_worker: "background.js" },
    permissions: [...base.permissions, "scripting"],
    content_scripts: base.content_scripts.map((c) => ({ ...c, match_origin_as_fallback: true })),
  },
  firefox: {
    ...base,
    background: { scripts: ["medical-starters.js", "background.js"] },
    browser_specific_settings: { gecko: { id: "atalhosarcanjo@medico.local", strict_min_version: "128.0" } },
  },
};

for (const [name, manifest] of Object.entries(targets)) {
  const out = `dist/${name}`;
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  cpSync("src", out, { recursive: true });
  writeFileSync(`${out}/prefix-guard.js`, guardJs);
  // Cria também index.html espelhando options.html para funcionar direto na raiz na Vercel
  cpSync("src/options.html", `${out}/index.html`);
  writeFileSync(`${out}/manifest.json`, JSON.stringify(manifest, null, 2) + "\n");
  console.log(`Compilado com sucesso: ${out}`);
}

// Atualiza os arquivos .zip quando PowerShell estiver disponível (Windows)
try {
  execSync('powershell -NoProfile -Command "Compress-Archive -Path \'dist/chrome/*\' -DestinationPath \'Atalhos-Arcanjo-Chrome-Edge.zip\' -Force"', { stdio: "ignore" });
  execSync('powershell -NoProfile -Command "Compress-Archive -Path \'dist/firefox/*\' -DestinationPath \'Atalhos-Arcanjo-Firefox.zip\' -Force"', { stdio: "ignore" });
  console.log("Pacotes ZIP atualizados: Atalhos-Arcanjo-Chrome-Edge.zip e Atalhos-Arcanjo-Firefox.zip");
} catch {
  // Em servidores Linux (como Vercel), utiliza os pacotes .zip versionados na raiz
}

// Copia os pacotes .zip para dentro de dist/chrome para que os links de download funcionem na Vercel
if (existsSync("Atalhos-Arcanjo-Chrome-Edge.zip")) {
  cpSync("Atalhos-Arcanjo-Chrome-Edge.zip", "dist/chrome/Atalhos-Arcanjo-Chrome-Edge.zip");
}
if (existsSync("Atalhos-Arcanjo-Firefox.zip")) {
  cpSync("Atalhos-Arcanjo-Firefox.zip", "dist/chrome/Atalhos-Arcanjo-Firefox.zip");
}
