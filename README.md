# srt-parser-2

A lightweight, forgiving SRT subtitle parser for JavaScript and TypeScript. Converts `.srt` text to an array of objects and back — including files with non-standard timestamps.

[![npm version](https://img.shields.io/npm/v/srt-parser-2.svg)](https://www.npmjs.com/package/srt-parser-2)
[![npm downloads](https://img.shields.io/npm/dw/srt-parser-2.svg)](https://www.npmjs.com/package/srt-parser-2)
[![CI](https://github.com/1c7/srt-parser-2/actions/workflows/ci.yml/badge.svg)](https://github.com/1c7/srt-parser-2/actions/workflows/ci.yml)
[![license](https://img.shields.io/npm/l/srt-parser-2.svg)](./LICENSE)

Works in both **Node.js** and **browsers** (pure text processing, no runtime dependencies for the library API).

## Install

```bash
npm install srt-parser-2
# or
yarn add srt-parser-2
# or
pnpm add srt-parser-2
```

## Usage

### JavaScript

```js
import Parser from "srt-parser-2";

const srt = `
1
00:00:11,544 --> 00:00:12,682
Hello
`;

const parser = new Parser();

// Parse SRT string to array
const lines = parser.fromSrt(srt);
console.log(lines);
/*
[
  {
    id: '1',
    startTime: '00:00:11,544',
    startSeconds: 11.544,
    endTime: '00:00:12,682',
    endSeconds: 12.682,
    text: 'Hello'
  }
]
*/

// Convert array back to SRT string (uses CRLF line endings)
const output = parser.toSrt(lines);
console.log(output);
```

### TypeScript

```ts
import Parser, { type Line } from "srt-parser-2";

const parser = new Parser();
const lines: Line[] = parser.fromSrt(srt);
```

To run the bundled example locally:

```bash
npm run build && node example/1.Comma.js
```

## API

| Method | Description |
| --- | --- |
| `fromSrt(data: string): Line[]` | Parses an SRT string into an array of subtitle cues. Handles comma and dot millisecond separators, `CRLF`/`CR`/`LF` line endings, trailing spaces on cue/time lines, and leading UTF-8 BOM. |
| `toSrt(data: Line[]): string` | Serializes subtitle cues back into an SRT string. Normalizes all line endings inside `text` (`\r\n`, `\n`, `\r`) to `\r\n`. |
| `correctFormat(time: string): string` | Normalizes a single timestamp string (e.g. `1:2:3.4` → `01:02:03,400`, `00:00:28.9670` → `00:00:28,967`). |
| `timestampToSeconds(timestamp: string): number` | Converts a timestamp string (`,` or `.` separator) to seconds, rounded to millisecond precision to avoid floating-point drift. |

Each `Line` object has the following shape:

```ts
interface Line {
  id: string;
  startTime: string;
  startSeconds: number;
  endTime: string;
  endSeconds: number;
  text: string;
}
```

## CLI

Convert an `.srt` file to JSON from the command line:

```bash
npx srt-parser-2 -i input.srt -o output.json --minify
```

| Option | Required | Default |
| --- | --- | --- |
| `--input` or `-i` | Yes | — |
| `--output` or `-o` | No | `output.json` |
| `--minify` | No | `false` |

## Why `srt-parser-2`?

Most SRT parsers ([`subtitles-parser`](https://www.npmjs.com/package/subtitles-parser), [`subtitles-parser-vtt`](https://www.npmjs.com/package/subtitles-parser-vtt), [`subtitle`](https://www.npmjs.com/package/subtitle), [`srt`](https://www.npmjs.com/package/srt)) work great on strictly formatted timestamps like `00:00:11,544`.

In real-world subtitle files, you often run into slightly malformed timestamps:

| Input | Other parsers | `srt-parser-2` | Normalized output |
| --- | --- | --- | --- |
| `00:00:01,544` | Yes | Yes | `00:00:01,544` |
| `00:00:01.544` | Some | Yes | `00:00:01,544` |
| `00:00:01.54` | Some | Yes | `00:00:01,540` |
| `00:00:00.3333` | No | Yes | `00:00:00,333` |
| `00:00:00.3` | No | Yes | `00:00:00,300` |
| `1:2:3.4` | No | Yes | `01:02:03,400` |

Normalization rules:

1. Hours, minutes, and seconds are left-padded with `0` to 2 digits (or truncated to the first 2 digits if longer).
2. Milliseconds are right-padded with `0` to 3 digits (or truncated to the first 3 digits if longer).
3. `.` separators are converted to standard `,` separators.
4. Leading UTF-8 BOM (`\uFEFF`) is stripped automatically when parsing.
5. `toSrt()` normalizes all line endings inside cue text to `\r\n`.

## Changelog

See [CHANGELOG.md](./CHANGELOG.md).

## License

[MIT](./LICENSE)
