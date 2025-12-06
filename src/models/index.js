import { DataTypes } from "sequelize";
import sequelize, { initDb } from "../config/db.js";

import TenantModel from "./Tenant.js";
import UserModel from "./User.js";
import CustomerModel from "./Customer.js";
import ProductModel from "./Product.js";
import OrderModel from "./Order.js";

const Tenant = TenantModel(sequelize, DataTypes);
const User = UserModel(sequelize, DataTypes);
const Customer = CustomerModel(sequelize, DataTypes);
const Product = ProductModel(sequelize, DataTypes);
const Order = OrderModel(sequelize, DataTypes);

Tenant.hasMany(User, { foreignKey: "tenantId" });
User.belongsTo(Tenant, { foreignKey: "tenantId" });

Tenant.hasMany(Customer, { foreignKey: "tenantId" });
Customer.belongsTo(Tenant, { foreignKey: "tenantId" });

Tenant.hasMany(Product, { foreignKey: "tenantId" });
Product.belongsTo(Tenant, { foreignKey: "tenantId" });

Tenant.hasMany(Order, { foreignKey: "tenantId" });
Order.belongsTo(Tenant, { foreignKey: "tenantId" });

export const syncModels = async () => {
  await initDb();
  await sequelize.sync({ alter: true });
  console.log("Models synced with MySQL");
};

export { sequelize, Tenant, User, Customer, Product, Order };
