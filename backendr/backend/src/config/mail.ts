import "dotenv/config";
import nodemailer from "nodemailer";
import express from "express";
import cors from "cors";
console.log("EMAIL:", process.env.EMAIL);
console.log("APP_PASSWORD EXISTS:", !!process.env.APP_PASSWORD);

export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL,
    pass: process.env.APP_PASSWORD,
  },
});