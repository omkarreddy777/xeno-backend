import { Tenant, Customer, Product, Order } from "../models/index.js";
import {
  fetchShopifyCustomers,
  fetchShopifyProducts,
  fetchShopifyOrders
} from "./shopifyService.js";

export const syncTenantData = async (tenantId) => {
  const tenant = await Tenant.findByPk(tenantId);
  if (!tenant) throw new Error("Tenant not found");

  const { shopDomain, accessToken } = tenant;

  console.log(`Starting sync for tenant: ${tenant.name}`);

  const customers = await fetchShopifyCustomers(shopDomain, accessToken);
  for (const c of customers) {
    await Customer.upsert({
      tenantId,
      shopifyCustomerId: c.id,
      email: c.email,
      firstName: c.first_name,
      lastName: c.last_name,
      totalSpent: c.total_spent,
      createdAtShopify: c.created_at
    });
  }

  const products = await fetchShopifyProducts(shopDomain, accessToken);
  for (const p of products) {
    const price =
      p.variants && p.variants.length > 0 ? p.variants[0].price : null;

    await Product.upsert({
      tenantId,
      shopifyProductId: p.id,
      title: p.title,
      status: p.status,
      price
    });
  }

  const orders = await fetchShopifyOrders(shopDomain, accessToken);
  for (const o of orders) {
    await Order.upsert({
      tenantId,
      shopifyOrderId: o.id,
      shopifyCustomerId: o.customer ? o.customer.id : null,
      totalPrice: o.total_price,
      currency: o.currency,
      createdAtShopify: o.created_at
    });
  }

  tenant.lastSyncedAt = new Date();
  await tenant.save();

  console.log(`Sync complete for tenant: ${tenant.name}`);
};
