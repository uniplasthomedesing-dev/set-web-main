const fs = require("node:fs");
const path = require("node:path");
const dir = path.join(__dirname, "..", process.argv[2] || "dist-netlify");
const siteUrl = (
  process.env.UNIPLAST_SITE_URL ||
  "https://uniplast-home-design-dz.netlify.app"
).replace(/\/+$/, "");
for (const name of ["robots.txt", "sitemap.xml"]) {
  const file = path.join(dir, name);
  if (!fs.existsSync(file)) continue;
  fs.writeFileSync(
    file,
    fs.readFileSync(file, "utf8").replaceAll("__SITE_URL__", siteUrl),
  );
}
