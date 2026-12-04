import { ESLint } from "eslint";
import fs from "node:fs";
import path from "node:path";
import { afterEach, expect, it } from "vitest";

const root = path.resolve(import.meta.dirname, "..");
const featureProbe = path.join(root, "src/features/home/boundary-probe.tsx");
const sharedProbe = path.join(root, "src/shared/boundary-probe.ts");

afterEach(() => {
  fs.rmSync(featureProbe, { force: true });
  fs.rmSync(sharedProbe, { force: true });
});

async function lint(file: string): Promise<string[]> {
  const eslint = new ESLint({ cwd: root });
  const results = await eslint.lintFiles([file]);
  return results.flatMap((result) =>
    result.messages.map((message) => `${message.ruleId ?? "unknown"}: ${message.message}`),
  );
}

it("fails when a feature imports another feature", async () => {
  fs.writeFileSync(
    featureProbe,
    'import { FramesPage } from "../frames/FramesPage";\nexport const probe = FramesPage;\n',
  );
  const messages = await lint(featureProbe);
  expect(messages.some((message) => message.startsWith("boundaries/dependencies"))).toBe(true);
});

it("fails when shared code imports a feature", async () => {
  fs.writeFileSync(
    sharedProbe,
    'import { HomePage } from "../features/home/HomePage";\nexport const probe = HomePage;\n',
  );
  const messages = await lint(sharedProbe);
  expect(messages.some((message) => message.startsWith("boundaries/dependencies"))).toBe(true);
});

it("allows a feature to import shared config", async () => {
  fs.writeFileSync(
    featureProbe,
    'import { site } from "../../config/site";\nexport const probe = site.orderEmail;\n',
  );
  const messages = await lint(featureProbe);
  expect(messages.filter((message) => message.startsWith("boundaries/"))).toEqual([]);
});
