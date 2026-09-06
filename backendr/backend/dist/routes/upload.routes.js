"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const upload_controllers_1 = require("../controllers/upload.controllers");
const upload_middlewares_1 = __importDefault(require("../middlewares/upload.middlewares"));
const auth_middlewares_1 = require("../middlewares/auth.middlewares");
const router = (0, express_1.Router)();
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
router.post("/upload", auth_middlewares_1.authMiddleware, upload_middlewares_1.default.single("image"), upload_controllers_1.uploadImage);
exports.default = router;
