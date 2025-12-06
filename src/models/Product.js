export default (sequelize, DataTypes) => {
  const Product = sequelize.define("Product", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    tenantId: { type: DataTypes.INTEGER, allowNull: false },
    shopifyProductId: { type: DataTypes.BIGINT, allowNull: false, unique: true },
    title: { type: DataTypes.STRING, allowNull: false },
    status: { type: DataTypes.STRING },
    price: { type: DataTypes.DECIMAL(10, 2) }
  });

  return Product;
};
