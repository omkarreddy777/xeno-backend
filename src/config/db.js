import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

console.log("ENV:", {
  DB_HOST: process.env.DB_HOST,
  DB_PORT: process.env.DB_PORT,
  DB_NAME: process.env.DB_NAME,
  DB_USER: process.env.DB_USER,
  DB_PASSWORD: process.env.DB_PASSWORD ? "****" : "(empty)"
});

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    dialect: "mysql",
    logging: false
  }
);

export const initDb = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connected to MySQL");
  } catch (err) {
    console.error("MySQL connection failed:", err.message);
    process.exit(1);
  }
};

export default sequelize;
