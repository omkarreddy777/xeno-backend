import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { syncTenantData } from "../services/syncService.js";
import { Tenant } from "../models/index.js";

const router = express.Router();

router.post("/sync", authMiddleware, async (req, res) => {
  try {
    await syncTenantData(req.user.tenantId);
    return res.json({ message: "Sync started" });
  } catch (err) {
    console.error("Sync error:", err.message);
    return res.status(500).json({ message: "Sync failed" });
  }
});

router.get("/last-sync", authMiddleware, async (req, res) => {
  try {
    const tenant = await Tenant.findByPk(req.user.tenantId);
    if (!tenant) {
      return res.status(404).json({ message: "Tenant not found" });
    }

    return res.json({ lastSyncedAt: tenant.lastSyncedAt });
  } catch (err) {
    console.error("Last sync error:", err.message);
    return res.status(500).json({ message: "Could not fetch sync time" });
  }
});

export default router;
