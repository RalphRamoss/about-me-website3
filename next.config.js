// Static export so the site can be hosted on GitHub Pages.
const base = process.env.BASE_PATH || "";
module.exports = {
  output: "export",
  basePath: base,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: base },
};
