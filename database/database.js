const Sequelize = require("sequelize");

const connection = new Sequelize(
    process.env.DB_NAME || "qaforum",
    process.env.DB_USER || "postgres",
    process.env.DB_PASS || "",
    {
        host: process.env.DB_HOST || "localhost",
        dialect: "postgres",
    }
);

module.exports = connection;
