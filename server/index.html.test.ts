import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

 describe("ArcaVault entry document", () => {
  it("contains the production metadata and React bootstrap mount", async () => {
    const html = await readFile(resolve(projectRoot, "client/index.html"), "utf8");

    expect(html).toContain('<html lang="en">');
    expect(html).toContain('<meta name="theme-color" content="#07111f" />');
    expect(html).toContain('<meta name="color-scheme" content="dark" />');
    expect(html).toContain('name="description"');
    expect(html).toContain('<title>ArcaVault | Institutional Crypto Wallet Platform</title>');
    expect(html).toContain('<div id="root"></div>');
    expect(html).toContain('<script type="module" src="/src/main.tsx"></script>');
  });
});
