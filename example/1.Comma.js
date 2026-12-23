// Run: npm run build && node example/1.Comma.js
import srtParser2 from "../dist/index.js";

let srt = `
1
00:00:11,544 --> 00:00:12,682
Hello
`;

const parser = new srtParser2();
const result = parser.fromSrt(srt);
console.log(result);
console.log("\n\n");

// turn array back to SRT string.
const srt_string = parser.toSrt(result);
console.log(srt_string);