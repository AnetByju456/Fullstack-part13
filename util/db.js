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
const { Umzug, SequelizeStorage } = require("umzug");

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

const runMigrations = async () => {
  const migrator = new Umzug({
    migrations: {
      glob: "migrations/*.js",
    },
    storage: new SequelizeStorage({
      sequelize,
      tableName: "migrations",
    }),
    context: sequelize.getQueryInterface(),
    logger: console,
  });

  const migrations = await migrator.up();

  console.log("Migrations up to date", {
    files: migrations.map((migration) => migration.name),
  });
};

const connectToDatabase = async () => {
  try {
    await sequelize.authenticate();
    await runMigrations();
    console.log("Connected to the database");
  } catch (error) {
    console.error("Failed to connect to the database:", error);
    process.exit(1);
  }
};

module.exports = { connectToDatabase, sequelize };
