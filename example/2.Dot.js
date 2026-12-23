// Run: npm run build && node example/2.Dot.js
import srtParser2 from "../dist/index.js";

const srt = `
1
00:00:11.544 --> 00:00:12.682
Hello
`;

const parser = new srtParser2();
const result = parser.fromSrt(srt);
console.log(result);
