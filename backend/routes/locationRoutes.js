
import express from "express";

const router = express.Router();

router.get("/search", async (req, res) => {
  try {
    const query = req.query.q?.trim();

    // Validate search input
    if (!query || query.length < 3) {
      return res.status(400).json({
        message: "Enter at least 3 characters"
      });
    }

    const url = new URL(
      "https://nominatim.openstreetmap.org/search"
    );

    url.searchParams.set("format", "jsonv2");
    url.searchParams.set("q", query);
    url.searchParams.set("limit", "5");

    const response = await fetch(url, {
      headers: {
        "User-Agent": "InterLink/1.0 (your-contact-email@example.com)"
      },
      signal: AbortSignal.timeout(10000)
    });

    if (!response.ok) {
      console.error("Nominatim status:", response.status);

      return res.status(502).json({
        message: "Location service is temporarily unavailable"
      });
    }

    const data = await response.json();

    return res.status(200).json(data);

  } catch (error) {
    console.error("Location search failed:", error);

    return res.status(500).json({
      message: "Unable to search locations"
    });
  }
});

export default router;
