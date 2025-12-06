export default (sequelize, DataTypes) => {
  const Tenant = sequelize.define("Tenant", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    shopDomain: { type: DataTypes.STRING, allowNull: false, unique: true },
    accessToken: { type: DataTypes.STRING, allowNull: false },
    lastSyncedAt: { type: DataTypes.DATE, allowNull: true }
  });

  return Tenant;
};
