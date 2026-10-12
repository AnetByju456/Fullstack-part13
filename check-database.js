const { sequelize } = require("./util/db");

const checkDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connected to PostgreSQL successfully.");

    const [tables] = await sequelize.query(`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      ORDER BY table_name;
    `);

    console.log("\nTables in the database:");
    console.table(tables);

    const [users] = await sequelize.query(`
  SELECT
    id,
    name,
    username,
    password_hash IS NOT NULL AS has_password_hash
  FROM users
  ORDER BY id;
`);

    console.log("\nExisting users:");
    console.table(users);

    const [blogs] = await sequelize.query(`
      SELECT *
      FROM blogs
      ORDER BY id;
    `);

    console.log("\nExisting blogs:");
    console.table(blogs);
  } catch (error) {
    console.error("Database inspection failed:", error.message);
  } finally {
    await sequelize.close();
  }
};

checkDatabase();
