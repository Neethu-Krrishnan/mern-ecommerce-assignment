
const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

router.get("/setup-defaults", async (req, res) => {
  try {
    const apiKey = process.env.PIXABAY_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        message: "Pixabay API key is missing"
      });
    }

    const imageDir = path.join(
      __dirname,
      "..",
      "public",
      "product-images"
    );

    fs.mkdirSync(imageDir, { recursive: true });

    
const products = [
  {
    file: "mobile.jpg",
    query: "smartphone isolated white background product photography"
  },
  {
    file: "watch.jpg",
    query: "smart watch isolated white background product photography"
  },
  {
    file: "headphones.jpg",
    query: "wireless headphones isolated white background product photography"
  }
];


    for (const product of products) {
      const filePath = path.join(imageDir, product.file);

      // Image already exists: do not download again
      if (fs.existsSync(filePath)) {
        continue;
      }

      const searchURL = new URL("https://pixabay.com/api/");
      searchURL.searchParams.set("key", apiKey);
      searchURL.searchParams.set("q", product.query);
      searchURL.searchParams.set("image_type", "photo");
      searchURL.searchParams.set("orientation", "horizontal");
      searchURL.searchParams.set("safesearch", "true");
      searchURL.searchParams.set("per_page", "3");

      const response = await fetch(searchURL);

      if (!response.ok) {
        throw new Error("Pixabay image search failed");
      }

      const data = await response.json();

      if (!data.hits || data.hits.length === 0) {
        throw new Error(`No image found for ${product.query}`);
      }

      
const imageResponse = await fetch(data.hits[0].webformatURL, {
  headers: {
    "User-Agent": "Mozilla/5.0"
  }
});

if (!imageResponse.ok) {
  console.log("Image URL:", data.hits[0].webformatURL);
  console.log("Download Status:", imageResponse.status);
  console.log("Download Error:", imageResponse.statusText);

  throw new Error("Image download failed");
}


      const imageBuffer = Buffer.from(
        await imageResponse.arrayBuffer()
      );

      fs.writeFileSync(filePath, imageBuffer);
    }

    res.json({
      message: "Default product images downloaded successfully"
    });

  } catch (error) {
    console.error("Image setup error:", error.message);

    res.status(500).json({
      message: "Failed to download product images"
    });
  }
});

module.exports = router;
