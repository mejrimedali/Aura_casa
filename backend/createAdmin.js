const bcrypt = require("bcrypt");
const pool = require("./db");

async function createAdmin() {
  try {
    const passwordHash = await bcrypt.hash("admin123", 10);

    await pool.query(
      `
      INSERT INTO users (full_name, email, password_hash, phone, role)
      VALUES ($1, $2, $3, $4, 'admin')
      ON CONFLICT (email) DO NOTHING
      `,
      ["Admin Aura Casa", "admin@auracasa.com", passwordHash, "+21600000000"]
    );

    console.log("Admin créé: admin@auracasa.com / admin123");
    process.exit();
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
}

createAdmin();