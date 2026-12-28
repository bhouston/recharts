# LemmaScript on Recharts

Run from the repository root with Node 26.3.0 and [Dafny 4.11.0](https://github.com/dafny-lang/dafny/releases/tag/v4.11.0) on PATH. The tools install separately from Recharts.

```sh
tools=$(mktemp -d)
npm install --prefix "$tools" --ignore-scripts lemmascript@0.6.25 typescript@5.9.3
export PATH="$tools/node_modules/.bin:$PATH"
dafny --version
node study/check.mjs
node study/check.mjs --negative
node study/check.mjs --explore
```

Each run extracts current source into temporary TypeScript files, generates Dafny and runs lsc check. For bisect the harness adds an invariant and termination measure to the generated proof. The mathSign arrow becomes a function declaration and normalizeAngle gets an explicit return type. No runtime source changes.

The default run requires seven successful proofs. The negative run replaces each postcondition with false and requires a proof failure. Exploration also runs the three blocked cases and allows failures. Set VERBOSE=1 to see the checker output for successes.

Number parameters become mathematical integers. This is a major restriction for fractional viewports. The checks say nothing about floating-point rounding, NaN or infinity.
