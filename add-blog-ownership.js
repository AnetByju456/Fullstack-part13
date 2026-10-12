const { sequelize } = require("./util/db");

const migrate = async () => {
  try {
    await sequelize.authenticate();

    await sequelize.query(`
      ALTER TABLE blogs
      ADD COLUMN IF NOT EXISTS user_id INTEGER
      REFERENCES users(id);
    `);

    console.log("Blog ownership column added successfully.");

    const [columns] = await sequelize.query(`
      SELECT column_name, data_type, is_nullable
      FROM information_schema.columns
      WHERE table_schema = 'public'
        AND table_name = 'blogs'
      ORDER BY ordinal_position;
    `);

    console.table(columns);
  } catch (error) {
    console.error("Migration failed:", error.message);
  } finally {
    await sequelize.close();
  }
};

migrate();
