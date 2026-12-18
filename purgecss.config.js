module.exports = {
  content: ["_site/**/*.html", "_site/**/*.js"],
  css: ["_site/assets/css/*.css"],
  output: "_site/assets/css/",
  skippedContentGlobs: ["_site/assets/**/*.html"],
  // MathJax creates mjx-* elements in the browser, so they never appear in the static HTML.
  safelist: {
    standard: [/^mjx-/],
    greedy: [/mjx-/],
  },
};
