import express from "express";
import { generateUploadUrl } from "../controllers/s3PresignController.js";
const router = express.Router();
import prisma from "../../prisma.js";


router.post("/pre-signed-url", generateUploadUrl);
router.post("/blogs", async (req, res) => {
  try {
    const { title, image, description, html } = req.body;

    if (!title || !html) {
      return res.status(400).json({ error: "Title and HTML content are required" });
    }

    const newBlog = await prisma.blog.create({
      data: {
        title,
        image,
        description,
        html,
      },
    });
    res.status(201).json(newBlog);
  } catch (error) {
    console.error("Error creating blog:", error);
    res.status(500).json({ error: "Failed to create blog" });
  }
});

router.get("/blogs", async (req, res) => {
  try {
    const blogs = await prisma.blog.findMany();
    res.json(blogs);
  } catch (error) {
    console.error("Error fetching blogs:", error);
    res.status(500).json({ error: "Failed to fetch blogs" });
  }
});

export default router;
