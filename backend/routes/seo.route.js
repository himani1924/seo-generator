import express from "express";
import { generateMetaTagsFromUrl } from "../controllers/seo.controller.js";

const router = express.Router();

router.post("/analyze", generateMetaTagsFromUrl);

export default router;
