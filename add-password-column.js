const { sequelize } = require("./util/db");

const addPasswordColumn = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connected to the database");

    await sequelize.query(`
      ALTER TABLE users
      ADD COLUMN IF NOT EXISTS password_hash VARCHAR(255);
    `);

    console.log("Password column added successfully");
  } catch (error) {
    console.error("Migration failed:", error.message);
  } finally {
    await sequelize.close();
  }
};

addPasswordColumn();
