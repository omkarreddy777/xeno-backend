import { Op, fn, col, literal } from "sequelize";
import { Customer, Order, Product } from "../models/index.js";

export const getSummaryMetrics = async (tenantId) => {
  const [customersCount, ordersCount, revenue] = await Promise.all([
    Customer.count({ where: { tenantId } }),
    Order.count({ where: { tenantId } }),
    Order.sum("totalPrice", { where: { tenantId } })
  ]);

  return {
    totalCustomers: customersCount || 0,
    totalOrders: ordersCount || 0,
    totalRevenue: revenue || 0
  };
};

export const getOrdersByDate = async (tenantId, startDate, endDate) => {
  const where = { tenantId };

  if (startDate || endDate) {
    where.createdAtShopify = {};
    if (startDate) where.createdAtShopify[Op.gte] = startDate;
    if (endDate) where.createdAtShopify[Op.lte] = endDate;
  }

  const rows = await Order.findAll({
    where,
    attributes: [
      [fn("DATE", col("createdAtShopify")), "date"],
      [fn("SUM", col("totalPrice")), "revenue"],
      [fn("COUNT", col("id")), "orderCount"]
    ],
    group: [literal("date")],
    order: [[literal("date"), "ASC"]]
  });

  return rows.map((r) => ({
    date: r.get("date"),
    revenue: Number(r.get("revenue")),
    orderCount: Number(r.get("orderCount"))
  }));
};

export const getTopCustomersBySpend = async (tenantId, limit = 5) => {
  const rows = await Order.findAll({
    where: { tenantId },
    attributes: [
      "shopifyCustomerId",
      [fn("SUM", col("totalPrice")), "totalSpend"]
    ],
    group: ["shopifyCustomerId"],
    order: [[literal("totalSpend"), "DESC"]],
    limit
  });

  const result = [];

  for (const row of rows) {
    const customer = await Customer.findOne({
      where: { tenantId, shopifyCustomerId: row.shopifyCustomerId }
    });

    if (!customer) continue;

    result.push({
      customerId: row.shopifyCustomerId,
      name: `${customer.firstName || ""} ${customer.lastName || ""}`.trim(),
      email: customer.email,
      totalSpend: Number(row.get("totalSpend"))
    });
  }

  return result;
};

export const getProductsForTenant = async (tenantId) => {
  const products = await Product.findAll({
    where: { tenantId },
    order: [["title", "ASC"]]
  });

  return products.map((p) => ({
    id: p.id,
    title: p.title,
    status: p.status,
    price: Number(p.price || 0)
  }));
};

export const getRecentOrders = async (tenantId, limit = 20) => {
  const orders = await Order.findAll({
    where: { tenantId },
    order: [["createdAtShopify", "DESC"]],
    limit
  });

  return orders.map((o) => ({
    id: o.id,
    shopifyOrderId: o.shopifyOrderId,
    customerId: o.shopifyCustomerId,
    totalPrice: Number(o.totalPrice),
    currency: o.currency,
    createdAt: o.createdAtShopify
  }));
};
