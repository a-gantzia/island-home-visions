// Turns the server build into a static site for GitHub Pages:
// starts the built server, saves the rendered home page as index.html
// (and 404.html), then stops the server.
import { spawn } from "node:child_process";
import { writeFile } from "node:fs/promises";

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
  await writeFile(".output/public/404.html", html);
  await writeFile(".output/public/.nojekyll", "");
  console.log(`Saved the home page (${html.length} bytes) as static HTML.`);
} finally {
  server.kill();
}
