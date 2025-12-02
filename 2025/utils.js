import fs from "node:fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export const readFileSync = (fileName) =>
  new Promise((resolve, reject) => {
    try {
      const data = fs.readFileSync(join(__dirname, fileName), "utf8");
      resolve(data);
    } catch (err) {
      reject(err);
    }
  });
