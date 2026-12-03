import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Satu baris jawaban: apakah semua air sama, dan kenapa.
// Sudut dispenser — air yang sama, nasibnya beda karena suhu dan ketersediaan.
const LINE =
  "Tidak — air dispenser yang sama: yang panas bikin kopi, yang dingin bikin pilek, yang habis bikin ribut satu rumah.";

// Gate bounty: /output/entry.txt harus UTF-8 1-140 karakter, satu baris,
// bukan hanya whitespace. Gagal keras di sini bila baris melanggar gate,
// supaya entri tidak pernah lolos lokal tapi ditolak grader.
const chars = [...LINE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`line must be 1-140 chars, got ${chars}`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("line must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
