import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { User, Tenant } from "../models/index.js";

dotenv.config();

const router = express.Router();

router.post("/signup", async (req, res) => {
  try {
    const { email, password, tenantName, shopDomain, accessToken } = req.body;

    if (!email || !password || !tenantName || !shopDomain || !accessToken) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const tenant = await Tenant.create({
      name: tenantName,
      shopDomain,
      accessToken
    });

    const hash = await bcrypt.hash(password, 10);

    const user = await User.create({
      email,
      passwordHash: hash,
      tenantId: tenant.id
    });

    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
      expiresIn: "7d"
    });

    return res.status(201).json({
      token,
      user: { email: user.email, tenantId: user.tenantId },
      tenant: { id: tenant.id, name: tenant.name }
    });
  } catch (err) {
    console.error("Signup error:", err.message);
    return res.status(500).json({ message: "Signup failed" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email }, include: Tenant });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
      expiresIn: "7d"
    });

    return res.json({
      token,
      user: { email: user.email, tenantId: user.tenantId },
      tenant: { id: user.Tenant.id, name: user.Tenant.name }
    });
  } catch (err) {
    console.error("Login error:", err.message);
    return res.status(500).json({ message: "Login failed" });
  }
});

export default router;
