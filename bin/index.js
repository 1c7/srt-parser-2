#!/usr/bin/env node
"use strict";

import { readFile, writeFile } from "fs/promises";

import { hideBin } from "yargs/helpers";
import path from "path";
import srtParser2 from "../dist/index.js";
import yargs from "yargs/yargs";

var argv = yargs(hideBin(process.argv)).argv;

var inputFilename = argv.i || argv.input;
var outputFilename = path.resolve(argv.o || argv.output || "output.json");
var parser = new srtParser2();
var minify = !!argv.minify;

if (!inputFilename) {
  throw new Error(
    "Input filename is required. Please use the -i or --input flag"
  );
}

try {
  const fileContents = await readFile(path.resolve(inputFilename));
  const result = parser.fromSrt(fileContents.toString());
  await writeFile(
    outputFilename,
    Buffer.from(JSON.stringify(result, null, minify ? undefined : 2)),
    { flag: "w" }
  );
  console.log("Successfully parsed and wrote to " + outputFilename);
} catch (err) {
  console.error("Failed to process subtitle file:");
  console.error(err);
  process.exit(1);
}
