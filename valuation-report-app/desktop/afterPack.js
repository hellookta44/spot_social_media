// Windows: sets the .exe icon and version details without Wine.
// macOS: ad-hoc signs the app so Apple Silicon Macs will open it (there is no paid Apple certificate).
const fs = require("fs"), path = require("path"), R = require("resedit"), { execFileSync } = require("child_process");

exports.default = async function afterPack(ctx) {
  if (ctx.electronPlatformName === "darwin") {
    const app = path.join(ctx.appOutDir, ctx.packager.appInfo.productFilename + ".app");
    execFileSync("codesign", ["--force", "--deep", "--sign", "-", app], { stdio: "inherit" });
    console.log("  • ad-hoc signed", path.basename(app));
    return;
  }
  if (ctx.electronPlatformName !== "win32") return;
  const info = ctx.packager.appInfo;
  const exe = path.join(ctx.appOutDir, info.productFilename + ".exe");
  const pe = R.NtExecutable.from(fs.readFileSync(exe), { ignoreCert: true });
  const res = R.NtExecutableResource.from(pe);

  const ico = R.Data.IconFile.from(fs.readFileSync(path.join(__dirname, "build", "icon.ico")));
  const group = R.Resource.IconGroupEntry.fromEntries(res.entries)[0];
  R.Resource.IconGroupEntry.replaceIconsForResource(res.entries, group ? group.id : 1, group ? group.lang : 1033, ico.icons.map(i => i.data));

  const [major, minor, patch] = info.version.split(".").map(Number);
  const vi = R.Resource.VersionInfo.fromEntries(res.entries)[0];
  vi.setFileVersion(major, minor, patch, 0);
  vi.setProductVersion(major, minor, patch, 0);
  vi.setStringValues({ lang: 1033, codepage: 1200 }, {
    ProductName: info.productName, FileDescription: info.productName, InternalName: info.productName,
    OriginalFilename: info.productFilename + ".exe", CompanyName: "", LegalCopyright: "",
    FileVersion: info.version, ProductVersion: info.version,
  });
  vi.outputToResourceEntries(res.entries);

  res.outputResource(pe);
  fs.writeFileSync(exe, Buffer.from(pe.generate()));
  console.log("  • set icon and version info", path.basename(exe));
};
