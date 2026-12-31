// Turns the server build into a static site for GitHub Pages:
// starts the built server, saves the Greek home page as index.html (and 404.html)
// the English page as en/index.html and the private feedback copy as
// sxolia/index.html, then stops the server.
import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";

const base = process.env.PAGES_BASE_PATH ?? "/";
const port = 4173;
const server = spawn(process.execPath, [".output/server/index.mjs"], {
  env: { ...process.env, PORT: String(port) },
  stdio: "inherit",
});

try {
  let html;
  for (let attempt = 0; attempt < 40 && !html; attempt++) {
    await new Promise((resolve) => setTimeout(resolve, 250));
    try {
      const response = await fetch(`http://localhost:${port}${base}`);
      if (!response.ok) throw new Error(`Home page returned ${response.status}`);
      html = await response.text();
    } catch (error) {
      if (attempt === 39) throw error;
    }
  }
  await writeFile(".output/public/index.html", html);
  const en = await fetch(`http://localhost:${port}${base}en/`);
  if (!en.ok) throw new Error(`English page returned ${en.status}`);
  const enHtml = await en.text();
  await mkdir(".output/public/en", { recursive: true });
  await writeFile(".output/public/en/index.html", enHtml);
  console.log(`Saved the English page (${enHtml.length} bytes).`);
  const sxolia = await fetch(`http://localhost:${port}${base}sxolia/`);
  if (!sxolia.ok) throw new Error(`Feedback page returned ${sxolia.status}`);
  await mkdir(".output/public/sxolia", { recursive: true });
  await writeFile(".output/public/sxolia/index.html", await sxolia.text());
  await writeFile(".output/public/404.html", html);
  await writeFile(".output/public/.nojekyll", "");
  console.log(`Saved the home page (${html.length} bytes) as static HTML.`);
} finally {
  server.kill();
}
