# Changelog

All notable changes to `srt-parser-2` are documented in this file.

## 1.2.5 - 2026-12-23

### Changed
- Updated package description to match GitHub (`SRT subtitle parser that also handles malformed timestamps.`).
- Synced rewritten `README.md` (badges, API table, clearer structure) to npm.
- Updated dev dependencies within semver ranges.

## 1.2.4 - 2026-12-23

### Fixed
- `toSrt()` now normalizes all line endings inside subtitle text (`\r\n`, `\n`, `\r`) to `\r\n` instead of replacing only the first `\n` and doubling `\r` in existing CRLF text (#23).
- `fromSrt()` now supports single-digit timecodes (PR #22, previously merged on `master` after `1.2.3`).
- `fromSrt()` now matches timestamps with 4 or more millisecond digits, matching the README and `correctFormat()`.
- `fromSrt()` now strips a leading UTF-8 BOM (`\uFEFF`) if present.
- `fromSrt()` now normalizes standalone `\r` line endings (instead of stripping them) and tolerates extra spaces/tabs around cue IDs and `-->`.
- `fromSrt()` now resets `seperator` back to `,` when reusing a `Parser` instance after parsing a dot-separated file.
- `timestampToSeconds()` now also accepts `.` as the millisecond separator.
- `fromSrt()` now has an explicit `Line[]` return type in TypeScript declarations.
- Moved `yargs` from `devDependencies` to `dependencies` so `npx srt-parser-2` works out of the box.
- Improved CLI error handling with proper `async/await` and non-zero exit code on failure.
- Exported `Line` as a type-only export (`export type { Line }`) for compatibility with Node.js native TypeScript type stripping.

### Changed
- Replaced deprecated `prepublish` script with `prepublishOnly: "npm run build"`.
- Added `"files": ["dist", "bin", "src"]` to exclude dev/editor files from the published npm package.
- Updated `example/1.Comma.js` and `example/2.Dot.js` to ESM imports so they run under `"type": "module"`.
- Fixed typos and inaccurate output example in `README.md`, and added TypeScript usage snippet.
- Removed unused `jest.config.js` and unused dev dependencies.
- Added GitHub Actions CI workflow to run build and tests.

## 1.2.3 - 2023-05-14

- Fixed CLI parser path and added `"type": "module"` (PR #20).
- Updated TypeScript compiler config.

## 1.2.2

- Fixed floating-point rounding in `timestampToSeconds()` (PR #17).
