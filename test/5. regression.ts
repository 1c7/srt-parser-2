import chai from "chai";
import parser, { Line } from "../src/index";

describe("Test toSrt newline normalization", function () {
  var p = new parser();

  function makeCue(text: string): Line {
    return {
      id: "1",
      startTime: "00:00:01,000",
      endTime: "00:00:02,000",
      startSeconds: 1,
      endSeconds: 2,
      text,
    };
  }

  it("should convert all LF newlines to CRLF", function () {
    const out = p.toSrt([makeCue("A\nB\nC")]);
    chai.expect(out).to.equal("1\r\n00:00:01,000 --> 00:00:02,000\r\nA\r\nB\r\nC\r\n\r\n");
  });

  it("should preserve existing CRLF without doubling CR", function () {
    const out = p.toSrt([makeCue("A\r\nB")]);
    chai.expect(out).to.equal("1\r\n00:00:01,000 --> 00:00:02,000\r\nA\r\nB\r\n\r\n");
  });

  it("should convert standalone CR to CRLF", function () {
    const out = p.toSrt([makeCue("A\rB")]);
    chai.expect(out).to.equal("1\r\n00:00:01,000 --> 00:00:02,000\r\nA\r\nB\r\n\r\n");
  });

  it("should normalize mixed newlines to CRLF", function () {
    const out = p.toSrt([makeCue("A\r\nB\nC\rD")]);
    chai.expect(out).to.equal("1\r\n00:00:01,000 --> 00:00:02,000\r\nA\r\nB\r\nC\r\nD\r\n\r\n");
  });
});

describe("Test fromSrt edge cases", function () {
  var p = new parser();

  it("should parse 4-digit milliseconds with comma", function () {
    const srt = "1\n00:00:28,9670 --> 00:00:30,1234\nHello\n";
    const result = p.fromSrt(srt);
    chai.expect(result).to.have.lengthOf(1);
    chai.expect(result[0].startTime).to.equal("00:00:28,967");
    chai.expect(result[0].endTime).to.equal("00:00:30,123");
  });

  it("should parse 4-digit milliseconds with dot", function () {
    const srt = "1\n00:00:28.9670 --> 00:00:30.1234\nHello\n";
    const result = p.fromSrt(srt);
    chai.expect(result).to.have.lengthOf(1);
    chai.expect(result[0].startTime).to.equal("00:00:28,967");
    chai.expect(result[0].endTime).to.equal("00:00:30,123");
  });

  it("should strip UTF-8 BOM at start of file", function () {
    const srt = "\uFEFF1\n00:00:01,000 --> 00:00:02,000\nHello\n";
    const result = p.fromSrt(srt);
    chai.expect(result).to.have.lengthOf(1);
    chai.expect(result[0].id).to.equal("1");
    chai.expect(result[0].text).to.equal("Hello");
  });

  it("should parse files with standalone CR line endings", function () {
    const srt = "1\r00:00:01,000 --> 00:00:02,000\rHello\r\r2\r00:00:03,000 --> 00:00:04,000\rWorld\r";
    const result = p.fromSrt(srt);
    chai.expect(result).to.have.lengthOf(2);
    chai.expect(result[0].text).to.equal("Hello");
    chai.expect(result[1].text).to.equal("World");
  });

  it("should tolerate trailing spaces on cue id and timestamp lines", function () {
    const srt = "1  \n00:00:01,000  -->  00:00:02,000\nHello\n";
    const result = p.fromSrt(srt);
    chai.expect(result).to.have.lengthOf(1);
    chai.expect(result[0].id).to.equal("1");
    chai.expect(result[0].text).to.equal("Hello");
  });

  it("should reset seperator when reusing parser instance", function () {
    const dotSrt = "1\n00:00:01.000 --> 00:00:02.000\nHello\n";
    const commaSrt = "1\n00:00:01,000 --> 00:00:02,000\nHello\n";
    const reusable = new parser();
    reusable.fromSrt(dotSrt);
    chai.expect(reusable.seperator).to.equal(".");
    reusable.fromSrt(commaSrt);
    chai.expect(reusable.seperator).to.equal(",");
  });

  it("should accept dot separator in timestampToSeconds()", function () {
    chai.expect(p.timestampToSeconds("00:01:20.460")).to.equal(80.46);
  });

  it("should normalize fractional seconds like fromSrt() in timestampToSeconds()", function () {
    chai.expect(p.timestampToSeconds("00:00:28.9")).to.equal(28.9);
    chai.expect(p.timestampToSeconds("1:2:3,04")).to.equal(3723.04);
    chai.expect(p.timestampToSeconds("00:00:28.9670")).to.equal(28.967);
    chai.expect(p.timestampToSeconds("00:00:28")).to.be.NaN;
  });
});
