import fs from "fs";
import path from "path";

export function getImages(folder: string) {
  const dir = path.join(process.cwd(), `public/${folder}`);

  const files = fs.readdirSync(dir);

  return files
    .filter((file) =>
      [".jpg", ".jpeg", ".png", ".webp"].includes(
        path.extname(file).toLowerCase(),
      ),
    )
    .map((file) => `/${folder}/${file}`);
}
