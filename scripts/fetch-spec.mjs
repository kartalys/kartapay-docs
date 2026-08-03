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
  const spec = JSON.parse(specText);

  // The upstream spec ships with an empty `servers` array, which leaves the
  // generated API Reference "Try It" panel with no host to send requests to.
  // Inject the real KartaPay hosts so Try It works out of the box.
  spec.servers = [
    {url: 'https://api.kartapay.me', description: 'Production'},
    {url: 'https://api-staging.kartapay.me', description: 'Staging'},
  ];

  await writeFile(
    path.join(OUT_DIR, 'openapi.json'),
    JSON.stringify(spec, null, 2) + '\n',
    'utf8',
  );

  console.log(`Fetched openapi.json into ${OUT_DIR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
