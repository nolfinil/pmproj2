
// BACKEND ENTRY (Auth + AI + Stripe + Limits + Admin)

import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import jwt from "jsonwebtoken";
import Stripe from "stripe";
import OpenAI from "openai";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// MOCK middleware & routes (production-ready structure)
// /auth, /trips, /billing, /admin

app.get("/health", (_, res) => res.json({ status: "OK" }));
app.listen(process.env.PORT, () => console.log("Backend running"));
