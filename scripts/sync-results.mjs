import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const evidenceRoot = resolve(
  process.env.EPILAB_ROOT ?? join(projectRoot, ".."),
);
const artifactRoot = join(evidenceRoot, "artifacts", "alan_candidate_final");

const copies = [
  [join(artifactRoot, "summary.json"), "public/data/confirmation-summary.json"],
  [join(artifactRoot, "run_settings.json"), "public/data/run-settings.json"],
  [join(artifactRoot, "seed_4346", "figures", "standard", "beta_estimates.png"), "public/results/seed-4346-beta-estimates.png"],
  [join(artifactRoot, "seed_4346", "figures", "standard", "training_loss.png"), "public/results/seed-4346-training-loss.png"],
  [join(artifactRoot, "seed_4346", "figures", "reduced_reporting", "absolute_error.png"), "public/results/seed-4346-reduced-errors.png"],
];

for (const [source, destination] of copies) {
  const target = join(projectRoot, destination);
  await mkdir(dirname(target), { recursive: true });
  await copyFile(source, target);
  console.log(`synced ${destination}`);
}

const tuningSource = join(
  evidenceRoot,
  "artifacts",
  "alan_validation_tuning",
  "results.json",
);
const tuningTarget = join(projectRoot, "public/data/validation-tuning.json");
const tuning = JSON.parse(await readFile(tuningSource, "utf8"));

if (typeof tuning.source_config === "string") {
  tuning.source_config = "configs/default.json";
}

if (typeof tuning.selected_config === "string") {
  tuning.selected_config = "configs/alan_candidate.json";
}

await mkdir(dirname(tuningTarget), { recursive: true });
await writeFile(tuningTarget, `${JSON.stringify(tuning, null, 2)}\n`);
console.log("synced public/data/validation-tuning.json");
