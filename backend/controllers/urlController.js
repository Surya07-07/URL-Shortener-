import shortid from "shortid";
import Url from "../models/Url.js";

export const shortenUrl = async (req, res) => {
  const { longUrl } = req.body;
  if (!longUrl) return res.status(400).json({ error: "Missing URL" });

  const shortCode = shortid.generate();
  const newUrl = await Url.create({ shortCode, longUrl });

  res.json({ shortUrl: `${process.env.BASE_URL}/${shortCode}` });
};

export const redirectUrl = async (req, res) => {
  const url = await Url.findOne({ shortCode: req.params.code });
  if (!url) return res.status(404).send("URL not found");

  url.clickCount++;
  await url.save();

  res.redirect(url.longUrl);
};
