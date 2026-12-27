import fs from "node:fs/promises";
import path from "node:path";

const ignoredDirectories = new Set(["node_modules", "dist"]);

// La validación debe usar únicamente archivos que puedan llegar a Pages.
// En particular, .local contiene material de trabajo privado de esta Mac.
export async function listSiteFiles(root, directory = root) {
  const result = [];
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory() && !ignoredDirectories.has(entry.name)) {
      result.push(...await listSiteFiles(root, absolute));
    } else if (entry.isFile()) {
      result.push(path.relative(root, absolute).split(path.sep).join("/"));
    }
  }
  return result.sort();
}
