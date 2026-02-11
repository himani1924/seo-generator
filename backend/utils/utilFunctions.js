import axios from "axios";
import * as cheerio from "cheerio";
export const scrapeContentFromUrl = async (url) => {
    const { data } = await axios.get(url, {
  timeout: 10000,
  headers: {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36",
    "Accept":
      "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
    "Connection": "keep-alive"
  }
});

    const $ = cheerio.load(data);
    return {
    title: $("title").text(),
    metaDescription: $('meta[name="description"]').attr("content") || "",
    h1: $("h1").first().text(),
    h2: $("h2").map((i, el) => $(el).text()).get(),
    content: $("p").map((i, el) => $(el).text()).get().join(" ")
  };
}