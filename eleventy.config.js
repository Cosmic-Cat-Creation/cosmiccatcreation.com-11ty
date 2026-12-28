import markdownIt from "markdown-it";
import markdownItClass from "markdown-it-class";
import tailwindcss from "eleventy-plugin-tailwindcss-4";
import { DateTime } from "luxon";
import "dotenv/config";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(tailwindcss, {
    input: "assets/css/tailwind.css",
  });
  eleventyConfig.addPlugin(eleventyImageTransformPlugin);

  const MarkdownItOptions = {
    html: true,
    breaks: true,
    linkify: true,
  };
  const md = new markdownIt(MarkdownItOptions).use(markdownItClass, {
    a: "text-dark-purple hover:underline",
  });

  eleventyConfig.setLibrary("md", md);

  eleventyConfig.addFilter("eventDate", (dateObj) => {
    return DateTime.fromJSDate(dateObj).setLocale("en-US").toLocaleString({
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  });

  eleventyConfig.setInputDirectory("content");
  eleventyConfig.setDataDirectory("_data");
  eleventyConfig.setLayoutsDirectory("_layouts");

  eleventyConfig.addPassthroughCopy({ "assets/favicon.ico": "/" });
  eleventyConfig.addPassthroughCopy({ "assets/icons": "icons" });
  eleventyConfig.addPassthroughCopy({ "assets/images": "images" });
}
