// Copies the web app (one level up) into ./web so it is bundled with the desktop app.
const fs = require("fs"), path = require("path");
const src = path.join(__dirname, ".."), out = path.join(__dirname, "web");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, "lib"), { recursive: true });
fs.copyFileSync(path.join(src, "index.html"), path.join(out, "index.html"));
for (const f of fs.readdirSync(path.join(src, "lib"))) fs.copyFileSync(path.join(src, "lib", f), path.join(out, "lib", f));
fs.copyFileSync(path.join(__dirname, "build", "icon.png"), path.join(out, "icon.png"));
console.log("Copied web app into", out);
