import fs from "fs/promises";
import path from "path";

const P = path.join(process.cwd(), "content.json");

export async function getContent() {
  return JSON.parse(await fs.readFile(P, "utf8"));
}

// Writes content.json directly. The temp file and rename keep the file intact if a save is interrupted.
export async function saveContent(obj: unknown) {
  const tmp = P + ".tmp";
  await fs.writeFile(tmp, JSON.stringify(obj, null, 2));
  await fs.rename(tmp, P);
}
