const { Sequelize } = require("sequelize");
const {
  PGHOST,
  PGPORT,
  PGDATABASE,
  PGUSER,
  PGPASSWORD,
  TEST_DATABASE_URL,
  TESTING,
} = require("./config");

const sequelize = TESTING
  ? new Sequelize(TEST_DATABASE_URL, {
      dialect: "postgres",
      logging: false,
    })
  : new Sequelize(PGDATABASE, PGUSER, PGPASSWORD, {
      host: PGHOST,
      port: Number(PGPORT),
      dialect: "postgres",
      dialectOptions: {
        ssl: {
          require: true,
          rejectUnauthorized: false,
        },
      },
    });

const connectToDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connected to the database");
  } catch (error) {
    console.error("Failed to connect to the database:", error.message);
    process.exit(1);
  }
};

module.exports = { connectToDatabase, sequelize };
