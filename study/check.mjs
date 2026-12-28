import { readFileSync, mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const negative = process.argv.includes("--negative");
const explore = process.argv.includes("--explore");
const dir = mkdtempSync(join(tmpdir(), "study-"));
const start = performance.now();
let passed = 0;
function run(command, args) {
  const child = spawnSync(command, args, { cwd: dir, encoding: "utf8", timeout: 30000 });
  if (child.error) throw child.error;
  return { code: child.status, log: child.stdout + child.stderr };
}

// Each extraction keeps the implementation body. The arrow needs a declaration.
const cases = {
  duration: ["r === (time < 0 ? 0 : time)", "animation/AnimationHandle.ts"],
  isInRange: [
    "r === (size === 0 ? start >= areaStart && start <= areaStart + areaSize : (start > areaStart || start + size > areaStart) && (start < areaStart + areaSize || start + size < areaStart + areaSize))",
    "component/LabelList.tsx",
  ],
  normalizeAngle: ["0 <= r && r < 180 && (angle - r) % 180 === 0", "util/CartesianUtils.ts"],
  mathSign: ["r === (value < 0 ? -1 : (value > 0 ? 1 : 0))", "util/DataUtils.ts"],
  clampPixel: ["length < 0 || (r >= start && r <= start + length)", "util/zoom/viewportWindow.ts"],
  clampRatio: ["0 <= r && r <= 1", "util/zoom/viewport.ts"],
  getViewportWidth: ["r === viewport.endRatio - viewport.startRatio", "util/zoom/viewport.ts"],
  round: ["value < 0 || r >= 0", "fill/symbolPath.ts"],
  bisect: ["0 <= r && r <= haystack.length", "util/scale/createCategoricalInverse.ts"],
  getEveryNth: ["r.length <= array.length", "util/getEveryNth.ts"],
};
const accepted = [
  "bisect",
  "duration",
  "isInRange",
  "normalizeAngle",
  "mathSign",
  "clampPixel",
  "getViewportWidth",
];
const verified = /[1-9]\d* verified, 0 errors/;
const rejected = /postcondition.*could not be proved|assertion might not hold/i;
function check(name, post, file) {
  const source = readFileSync("src/" + file, "utf8");
  const pos = source.indexOf(
    name === "mathSign"
      ? "const mathSign ="
      : "function " + name + (name === "getEveryNth" ? "<" : "("),
  );
  if (pos < 0) throw Error(name);
  let fn = source.slice(pos).match(/^[\s\S]*?^\}/m)[0];
  fn = fn
    .replace("const mathSign = (value: number) =>", "function mathSign(value: number): number")
    .replace("normalizeAngle(angle: number)", "normalizeAngle(angle: number): number");
  const types =
    name === "getViewportWidth"
      ? source.match(/export (?:type|interface) AxisViewport[^}]+}/)[0] + "\n"
      : "";
  const requires = name === "bisect" ? "//@ requires haystack.length > 0\n" : "";
  const spec = "//@ ensures " + post.replace(/\br\b/g, "\\result") + "\n";
  writeFileSync(join(dir, name + ".ts"), types + requires + spec + fn);
  const generated = run("lsc", ["gen", name + ".ts"]);
  if (generated.code !== 0) return generated;
  const dfy = readFileSync(join(dir, name + ".dfy"), "utf8");
  if (!dfy.includes("  ensures ")) return { code: 2, log: dfy };
  if (name === "bisect") {
    const loop = "  while (lo < hi)";
    if (!dfy.includes(loop)) throw Error("Unexpected generated loop");
    writeFileSync(
      join(dir, name + ".dfy"),
      dfy.replace(
        loop,
        loop + "\n    invariant 0 <= lo <= hi <= |haystack|\n    decreases hi - lo",
      ),
    );
  }
  return run("lsc", ["check", name + ".ts"]);
}

try {
  for (const [name, [post, file]] of Object.entries(cases)) {
    if (!explore && !accepted.includes(name)) continue;
    const { code, log } = check(name, negative ? "false" : post, file);
    const ok = negative ? code === 1 && rejected.test(log) : code === 0 && verified.test(log);
    console.log(name, ok ? (negative ? "rejected" : "verified") : "unconfirmed");
    if (ok) passed++;
    if (!ok || process.env.VERBOSE) console.log(log);
  }
  console.log(passed, "confirmed in", ((performance.now() - start) / 1000).toFixed(3), "s");
  if (!explore && (!passed || passed !== accepted.length)) process.exitCode = 1;
} finally {
  rmSync(dir, { recursive: true, force: true });
}
