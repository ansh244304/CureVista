import { Router } from "express";
import { uploadImage } from "../controllers/upload.controllers";
import upload from "../middlewares/upload.middlewares";
import { authMiddleware } from "../middlewares/auth.middlewares";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Upload
 *   description: File Upload APIs
 */

/**
 * @swagger
 * /upload:
 *   post:
 *     summary: Upload an image
 *     description: Uploads an image to Cloudinary and returns the image URL.
 *     tags: [Upload]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - image
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Image uploaded successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               imageUrl: https://res.cloudinary.com/demo/image/upload/sample.jpg
 *       400:
 *         description: No image uploaded.
 *       401:
 *         description: Unauthorized.
 *       500:
 *         description: Internal server error.
 */
router.post(
    "/upload",
    authMiddleware,
    upload.single("image"),
    uploadImage
);

export default router;