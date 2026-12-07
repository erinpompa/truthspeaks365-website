// Pre-compiles every .jsx to .js and points the HTML at the compiled files,
// so visitors' browsers no longer have to download Babel and compile on the fly.
const fs = require("fs");
const path = require("path");
const ROOT = process.cwd();
const OUT = path.join(ROOT, "_site");
const SKIP = new Set([".git", ".github", "_site", "node_modules"]);
const babel = require(process.env.BABEL_DIR + "/node_modules/@babel/core");
const presets = [
  [require.resolve(process.env.BABEL_DIR + "/node_modules/@babel/preset-env"), { targets: "defaults", modules: false }],
  require.resolve(process.env.BABEL_DIR + "/node_modules/@babel/preset-react"),
];

function walk(dir, rel = "") {
  for (const name of fs.readdirSync(dir)) {
    if (!rel && SKIP.has(name)) continue;
    // match GitHub Pages: skip hidden and underscore files and folders
    if (/^[._#~]/.test(name) && name !== ".well-known") continue;
    const abs = path.join(dir, name), r = rel ? rel + "/" + name : name;
    const st = fs.statSync(abs);
    if (st.isDirectory()) { walk(abs, r); continue; }
    const dest = path.join(OUT, r);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(abs, dest);
    if (r.endsWith(".jsx")) {
      const src = fs.readFileSync(abs, "utf8");
      const out = babel.transformSync(src, { presets, sourceType: "script", filename: r, compact: true, comments: false, babelrc: false, configFile: false });
      fs.writeFileSync(dest.replace(/\.jsx$/, ".js"), out.code);
      console.log("compiled", r);
    } else if (r.endsWith(".html") && !r.startsWith("scraps/")) {
      let s = fs.readFileSync(abs, "utf8");
      if (!/text\/babel/.test(s)) continue;
      if (/<script type="text\/babel"(?![^>]*\ssrc=)[^>]*>/.test(s)) throw new Error("inline babel script in " + r);
      s = s.replace(/<script type="text\/babel" src="([^"]+)\.jsx(\?[^"]*)?"><\/script>/g, (m, p, q) => `<script defer src="${p}.js${q || ""}"></script>`);
      s = s.replace(/[ \t]*<script[^>]*babel\.min\.js[^>]*><\/script>[ \t]*\r?\n?/g, "");
      if (/text\/babel|babel\.min\.js/.test(s)) throw new Error("leftover babel in " + r);
      fs.writeFileSync(dest, s);
      console.log("rewrote", r);
    }
  }
}
fs.rmSync(OUT, { recursive: true, force: true });
walk(ROOT);
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
