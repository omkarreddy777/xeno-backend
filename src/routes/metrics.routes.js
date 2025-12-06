import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import {
  getSummaryMetrics,
  getOrdersByDate,
  getTopCustomersBySpend,
  getProductsForTenant,
  getRecentOrders
} from "../services/metricsService.js";

const router = express.Router();

router.get("/summary", authMiddleware, async (req, res) => {
  try {
    const data = await getSummaryMetrics(req.user.tenantId);
    return res.json(data);
  } catch (err) {
    console.error("Summary metrics error:", err.message);
    return res.status(500).json({ message: "Could not fetch summary" });
  }
});

router.get("/orders", authMiddleware, async (req, res) => {
  try {
    const { start, end } = req.query;

    const startDate = start ? new Date(start) : undefined;
    const endDate = end ? new Date(end) : undefined;

    const data = await getOrdersByDate(req.user.tenantId, startDate, endDate);
    return res.json(data);
  } catch (err) {
    console.error("Orders error:", err.message);
    return res.status(500).json({ message: "Could not fetch orders" });
  }
});

router.get("/top-customers", authMiddleware, async (req, res) => {
  try {
    const data = await getTopCustomersBySpend(req.user.tenantId, 5);
    return res.json(data);
  } catch (err) {
    console.error("Top customers error:", err.message);
    return res.status(500).json({ message: "Could not fetch customers" });
  }
});

router.get("/products", authMiddleware, async (req, res) => {
  try {
    const data = await getProductsForTenant(req.user.tenantId);
    return res.json(data);
  } catch (err) {
    console.error("Products error:", err.message);
    return res.status(500).json({ message: "Could not fetch products" });
  }
});

router.get("/orders-list", authMiddleware, async (req, res) => {
  try {
    const limit = Number(req.query.limit) || 20;
    const data = await getRecentOrders(req.user.tenantId, limit);
    return res.json(data);
  } catch (err) {
    console.error("Orders list error:", err.message);
    return res.status(500).json({ message: "Could not fetch orders list" });
  }
});

export default router;
