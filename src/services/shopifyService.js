import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const API_VERSION = process.env.SHOPIFY_API_VERSION || "2024-01";

const buildShopifyClient = (shopDomain, accessToken) => {
  return axios.create({
    baseURL: `https://${shopDomain}/admin/api/${API_VERSION}`,
    headers: {
      "X-Shopify-Access-Token": accessToken,
      "Content-Type": "application/json"
    },
    timeout: 10000
  });
};

export const fetchShopifyCustomers = async (shopDomain, accessToken) => {
  const client = buildShopifyClient(shopDomain, accessToken);
  const res = await client.get("/customers.json", { params: { limit: 250 } });
  return res.data.customers || [];
};

export const fetchShopifyProducts = async (shopDomain, accessToken) => {
  const client = buildShopifyClient(shopDomain, accessToken);
  const res = await client.get("/products.json", { params: { limit: 250 } });
  return res.data.products || [];
};

export const fetchShopifyOrders = async (shopDomain, accessToken, sinceDate) => {
  const client = buildShopifyClient(shopDomain, accessToken);

  const params = {
    limit: 250,
    status: "any"
  };

  if (sinceDate) {
    params.created_at_min = sinceDate.toISOString();
  }

  const res = await client.get("/orders.json", { params });
  return res.data.orders || [];
};
