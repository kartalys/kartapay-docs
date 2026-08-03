// Downloads the public KartaPay OpenAPI spec so the site always builds
// against the latest published API — never commit the output.
import {mkdir, writeFile} from 'node:fs/promises';
import path from 'node:path';

const REPO_RAW_BASE =
  'https://raw.githubusercontent.com/kartalys/kartapay-api-spec/main';
const OUT_DIR = path.resolve(process.cwd(), 'openapi');

async function fetchText(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}: ${res.status} ${res.statusText}`);
  }
  return res.text();
}

async function main() {
  await mkdir(OUT_DIR, {recursive: true});

  // The public kartalys/kartapay-api-spec repo publishes a single,
  // self-contained (non-split) OpenAPI 3.0.0 document as JSON at this path —
  // confirmed via the GitHub API, not the YAML path originally assumed.
  const specText = await fetchText(`${REPO_RAW_BASE}/specs/api-spec.json`);
  await writeFile(path.join(OUT_DIR, 'openapi.json'), specText, 'utf8');

  console.log(`Fetched openapi.json into ${OUT_DIR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
