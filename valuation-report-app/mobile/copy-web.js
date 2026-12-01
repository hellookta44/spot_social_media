// Copies the web app (one level up) into ./www for the Android build.
const fs = require("fs"), path = require("path");
const src = path.join(__dirname, ".."), out = path.join(__dirname, "www");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, "lib"), { recursive: true });
fs.copyFileSync(path.join(src, "index.html"), path.join(out, "index.html"));
for (const f of fs.readdirSync(path.join(src, "lib"))) fs.copyFileSync(path.join(src, "lib", f), path.join(out, "lib", f));
console.log("Copied web app into", out);
