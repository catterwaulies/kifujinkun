const htmlmin = require("html-minifier-terser");

module.exports = function(eleventyConfig) {  

    eleventyConfig.addPassthroughCopy("assets");
    eleventyConfig.addPassthroughCopy("blorbo.css");
    eleventyConfig.addPassthroughCopy("button.png");
    eleventyConfig.addPassthroughCopy("mestyle.css");
    eleventyConfig.addPassthroughCopy("404play.js");
    eleventyConfig.addPassthroughCopy("bestondesktop.gif");
    eleventyConfig.addPassthroughCopy("new.png");

    eleventyConfig.addTransform("htmlmin", function (content) {
    if ((this.page.outputPath || "").endsWith(".html")) {
      let minified = htmlmin.minify(content, {
        useShortDoctype: true,
        removeComments: true,
        collapseWhitespace: true,
        minifyCSS: true,
        minifyJS: true,
      });
      return minified;
    }
    return content;
    
    
});
};