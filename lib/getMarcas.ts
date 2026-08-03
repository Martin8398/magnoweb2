import fs from "fs";
import path from "path";

export function getMarcas() {
  const dir = path.join(process.cwd(), "public/marcas");

  const files = fs.readdirSync(dir);

  return files.map((file) => `/marcas/${file}`);
}
