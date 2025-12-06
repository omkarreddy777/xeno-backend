export default (sequelize, DataTypes) => {
  const Customer = sequelize.define("Customer", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    tenantId: { type: DataTypes.INTEGER, allowNull: false },
    shopifyCustomerId: { type: DataTypes.BIGINT, allowNull: false, unique: true },
    email: { type: DataTypes.STRING },
    firstName: { type: DataTypes.STRING },
    lastName: { type: DataTypes.STRING },
    totalSpent: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
    createdAtShopify: { type: DataTypes.DATE }
  });

  return Customer;
};
