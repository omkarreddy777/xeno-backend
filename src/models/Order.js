export default (sequelize, DataTypes) => {
  const Order = sequelize.define("Order", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    tenantId: { type: DataTypes.INTEGER, allowNull: false },
    shopifyOrderId: { type: DataTypes.BIGINT, allowNull: false, unique: true },
    shopifyCustomerId: { type: DataTypes.BIGINT },
    totalPrice: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    currency: { type: DataTypes.STRING, allowNull: false },
    createdAtShopify: { type: DataTypes.DATE }
  });

  return Order;
};
