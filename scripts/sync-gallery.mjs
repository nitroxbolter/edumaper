import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, extname, join, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const indexPath = join(root, "index.html");
const imagePath = join(root, "images");
const extensions = new Set([".avif", ".gif", ".jpeg", ".jpg", ".png", ".webp"]);
const escapeHtml = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

const files = readdirSync(imagePath, { withFileTypes: true })
  .filter((entry) => entry.isFile() && extensions.has(extname(entry.name).toLowerCase()))
  .map((entry) => entry.name)
  .sort((a, b) => a.localeCompare(b, "pt-BR", { sensitivity: "base" }));

const lines = [
  '      <section class="works section-band" id="trabalhos" aria-labelledby="trabalhos-title">',
  '        <div class="section-heading">',
  '          <p class="eyebrow">Trabalhos realizados</p>',
  '          <h2 id="trabalhos-title">Galeria de mapas</h2>',
  '        </div>',
  '        <div class="carousel works-carousel" data-carousel aria-label="Galeria de mapas">',
  '          <button class="carousel-arrow prev" type="button" aria-label="Imagem anterior">&lsaquo;</button>',
  '          <div class="carousel-track">',
];

for (const [index, file] of files.entries()) {
  const src = `images/${encodeURIComponent(file)}`;
  const alt = escapeHtml(`Mapa ${file.slice(0, -extname(file).length)}`);
  const label = escapeHtml(`Ampliar imagem ${file}`);
  const loading = index === 0 ? "" : ' loading="lazy"';
  lines.push(
    `            <button class="gallery-image" type="button" aria-label="${label}"><img src="${src}" alt="${alt}" decoding="async"${loading} /></button>`,
  );
}

lines.push(
  '          </div>',
  '          <button class="carousel-arrow next" type="button" aria-label="Próxima imagem">&rsaquo;</button>',
  '        </div>',
  '      </section>',
);

const page = readFileSync(indexPath, "utf8");
const newline = page.includes("\r\n") ? "\r\n" : "\n";
const start = page.indexOf('      <section class="works section-band"');
const end = page.indexOf('      </section>', start) + '      </section>'.length;
if (start < 0 || end < '      </section>'.length) {
  throw new Error("Seção da galeria não encontrada em index.html.");
}

writeFileSync(indexPath, page.slice(0, start) + lines.join(newline) + page.slice(end));
console.log(`Galeria atualizada com ${files.length} imagens da raiz de images/.`);
