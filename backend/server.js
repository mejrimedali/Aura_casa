const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const slugify = require("slugify");
const path = require("path");

require("dotenv").config();

const pool = require("./db");

const app = express();
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + "-" + file.originalname.replace(/\s+/g, "-");
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

function auth(req, res, next) {
  const token = req.headers.authorization?.replace("Bearer ", "");

  if (!token) {
    return res.status(401).json({ message: "Token manquant" });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ message: "Token invalide" });
  }
}

function adminOnly(req, res, next) {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Accès refusé" });
  }

  next();
}

app.get("/", (req, res) => {
  res.json({ message: "Aura Casa API fonctionne" });
});

/* REGISTER CLIENT */
app.post("/api/auth/register", async (req, res) => {
  try {
    const { fullName, email, phone, password } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({
        message: "Nom, email et mot de passe obligatoires",
      });
    }

    const exist = await pool.query("SELECT id FROM users WHERE email=$1", [
      email,
    ]);

    if (exist.rows.length > 0) {
      return res.status(400).json({ message: "Email déjà utilisé" });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const result = await pool.query(
      `
      INSERT INTO users (full_name, email, phone, password_hash, role)
      VALUES ($1, $2, $3, $4, 'client')
      RETURNING id, full_name, email, phone, role
      `,
      [fullName, email, phone || null, passwordHash]
    );

    res.status(201).json({
      message: "Compte créé avec succès",
      user: result.rows[0],
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* LOGIN CLIENT */
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await pool.query(
      "SELECT * FROM users WHERE email=$1 AND is_active=true",
      [email]
    );

    const user = result.rows[0];

    if (!user) {
      return res.status(401).json({
        message: "Email ou mot de passe incorrect",
      });
    }

    const validPassword = await bcrypt.compare(password, user.password_hash);

    if (!validPassword) {
      return res.status(401).json({
        message: "Email ou mot de passe incorrect",
      });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      token,
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* LOGIN ADMIN */
app.post("/api/admin/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await pool.query(
      "SELECT * FROM users WHERE email=$1 AND role='admin' AND is_active=true",
      [email]
    );

    const user = result.rows[0];

    if (!user) {
      return res.status(401).json({
        message: "Email ou mot de passe incorrect",
      });
    }

    const validPassword = await bcrypt.compare(password, user.password_hash);

    if (!validPassword) {
      return res.status(401).json({
        message: "Email ou mot de passe incorrect",
      });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      token,
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* META DATA */
app.get("/api/meta", async (req, res) => {
  try {
    const cities = await pool.query("SELECT id, name FROM cities ORDER BY name");
    const statuses = await pool.query("SELECT id, name, slug FROM property_statuses ORDER BY name");
    const types = await pool.query("SELECT id, name, slug FROM property_types ORDER BY name");

    res.json({
      cities: cities.rows,
      types: types.rows,
      statuses: statuses.rows,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* AJOUT ANNONCE ADMIN - REFERENCE AUTOMATIQUE */
app.post(
  "/api/admin/properties",
  auth,
  adminOnly,
  upload.array("images", 10),
  async (req, res) => {
    const client = await pool.connect();

    try {
      await client.query("BEGIN");

      const {
        title,
        description,
        price,
        surface_m2,
        bedrooms,
        bathrooms,
        garages,
        city_id,
        property_type_id,
        property_status_id,
        is_featured,
        is_published,
        is_furnished,
        has_garden,
        has_pool,
        has_terrace,
        has_elevator,
      } = req.body;

      if (!title || !description || !price || !property_type_id || !property_status_id) {
        await client.query("ROLLBACK");
        return res.status(400).json({
          message: "Titre, description, prix, type et statut sont obligatoires",
        });
      }

      const now = Date.now();
      const slug = slugify(title, { lower: true, strict: true }) + "-" + now;
      const reference_code = "AC-" + now;

      const propertyResult = await client.query(
        `
        INSERT INTO properties (
          title,
          slug,
          reference_code,
          description,
          price,
          surface_m2,
          bedrooms,
          bathrooms,
          garages,
          city_id,
          property_type_id,
          property_status_id,
          is_featured,
          is_published,
          is_furnished,
          has_garden,
          has_pool,
          has_terrace,
          has_elevator,
          published_at
        )
        VALUES (
          $1,$2,$3,$4,$5,
          $6,$7,$8,$9,$10,
          $11,$12,$13,$14,$15,
          $16,$17,$18,$19,NOW()
        )
        RETURNING *
        `,
        [
          title,
          slug,
          reference_code,
          description,
          Number(price),
          surface_m2 ? Number(surface_m2) : null,
          bedrooms ? Number(bedrooms) : 0,
          bathrooms ? Number(bathrooms) : 0,
          garages ? Number(garages) : 0,
          city_id || null,
          property_type_id,
          property_status_id,
          is_featured === "true",
          is_published !== "false",
          is_furnished === "true",
          has_garden === "true",
          has_pool === "true",
          has_terrace === "true",
          has_elevator === "true",
        ]
      );

      const property = propertyResult.rows[0];

      if (req.files && req.files.length > 0) {
        for (let i = 0; i < req.files.length; i++) {
          await client.query(
            `
            INSERT INTO property_images (
              property_id,
              image_url,
              sort_order,
              is_cover
            )
            VALUES ($1, $2, $3, $4)
            `,
            [
              property.id,
              `/uploads/${req.files[i].filename}`,
              i,
              i === 0,
            ]
          );
        }
      }

      await client.query("COMMIT");

      res.status(201).json({
        message: "Annonce ajoutée avec succès",
        property,
      });
    } catch (err) {
      await client.query("ROLLBACK");

      if (err.code === "23505") {
        return res.status(400).json({
          message: "Référence déjà utilisée, réessayez",
        });
      }

      res.status(500).json({ message: err.message });
    } finally {
      client.release();
    }
  }
);
/* SEARCH PROPERTIES */
/* SEARCH PROPERTIES */
app.get("/api/properties/search", async (req, res) => {
  try {
    const {
      statusId,
      typeId,
      cityId,
      bedrooms,
      surfaceMin,
      priceMin,
      priceMax,
      garden,
      pool,
      furnished,
    } = req.query;

    const gardenValue = garden === "true" ? true : null;
    const poolValue = pool === "true" ? true : null;
    const furnishedValue = furnished === "true" ? true : null;

    const result = await pool.query(
      `
      SELECT 
        p.*,
        c.name AS city_name,
        pt.name AS type_name,
        ps.name AS status_name,
        pi.image_url AS cover_image
      FROM properties p
      LEFT JOIN cities c ON c.id = p.city_id
      LEFT JOIN property_types pt ON pt.id = p.property_type_id
      LEFT JOIN property_statuses ps ON ps.id = p.property_status_id
      LEFT JOIN property_images pi ON pi.property_id = p.id AND pi.is_cover = true
      WHERE p.is_published = true
        AND LOWER(pt.name) NOT IN ('terrain')
        AND ($1::BIGINT IS NULL OR p.property_status_id = $1)
        AND ($2::BIGINT IS NULL OR p.property_type_id = $2)
        AND ($3::BIGINT IS NULL OR p.city_id = $3)
        AND ($4::INT IS NULL OR p.bedrooms >= $4)
        AND ($5::NUMERIC IS NULL OR p.surface_m2 >= $5)
        AND ($6::NUMERIC IS NULL OR p.price >= $6)
        AND ($7::NUMERIC IS NULL OR p.price <= $7)
        AND ($8::BOOLEAN IS NULL OR p.has_garden = $8)
        AND ($9::BOOLEAN IS NULL OR p.has_pool = $9)
        AND ($10::BOOLEAN IS NULL OR p.is_furnished = $10)
      ORDER BY p.is_featured DESC, p.created_at DESC
      `,
      [
        statusId || null,
        typeId || null,
        cityId || null,
        bedrooms || null,
        surfaceMin || null,
        priceMin || null,
        priceMax || null,
        gardenValue,
        poolValue,
        furnishedValue,
      ]
    );

    res.json(result.rows);
  } catch (err) {
    console.error("SEARCH ERROR:", err);
    res.status(500).json({ message: err.message });
  }
});
app.get("/api/properties/by-city", async (req, res) => {
  try {
    const { city } = req.query;

    const result = await pool.query(
      `
      SELECT 
        p.*,
        c.name AS city_name,
        pt.name AS type_name,
        ps.name AS status_name,
        pi.image_url AS cover_image
      FROM properties p
      LEFT JOIN cities c ON c.id = p.city_id
      LEFT JOIN property_types pt ON pt.id = p.property_type_id
      LEFT JOIN property_statuses ps ON ps.id = p.property_status_id
      LEFT JOIN property_images pi ON pi.property_id = p.id AND pi.is_cover = true
      WHERE p.is_published = true
        AND LOWER(c.name) = LOWER($1)
      ORDER BY p.is_featured DESC, p.created_at DESC
      `,
      [city]
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
app.get("/api/properties/terrains", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        p.*,
        c.name AS city_name,
        pt.name AS type_name,
        ps.name AS status_name,
        pi.image_url AS cover_image
      FROM properties p
      LEFT JOIN cities c ON c.id = p.city_id
      LEFT JOIN property_types pt ON pt.id = p.property_type_id
      LEFT JOIN property_statuses ps ON ps.id = p.property_status_id
      LEFT JOIN property_images pi ON pi.property_id = p.id AND pi.is_cover = true
      WHERE LOWER(pt.name) = 'terrain'
        AND p.is_published = true
      ORDER BY p.created_at DESC
    `);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get("/api/properties/location", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        p.*,
        c.name AS city_name,
        pt.name AS type_name,
        ps.name AS status_name,
        pi.image_url AS cover_image
      FROM properties p
      LEFT JOIN cities c ON c.id = p.city_id
      LEFT JOIN property_types pt ON pt.id = p.property_type_id
      LEFT JOIN property_statuses ps ON ps.id = p.property_status_id
      LEFT JOIN property_images pi ON pi.property_id = p.id AND pi.is_cover = true
      WHERE LOWER(ps.slug) = 'location'
        AND p.is_published = true
      ORDER BY p.is_featured DESC, p.created_at DESC
    `);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
/* LIST ANNONCES */
app.get("/api/properties", async (req, res) => {
  try {
    const result = await pool.query(
      `
      SELECT 
        p.*,
        c.name AS city_name,
        pt.name AS type_name,
        ps.name AS status_name,
        pi.image_url AS cover_image
      FROM properties p
      LEFT JOIN cities c ON c.id = p.city_id
      LEFT JOIN property_types pt ON pt.id = p.property_type_id
      LEFT JOIN property_statuses ps ON ps.id = p.property_status_id
      LEFT JOIN property_images pi ON pi.property_id = p.id AND pi.is_cover = true
      WHERE p.is_published = true
      AND LOWER(pt.name) NOT IN ('terrain')
      ORDER BY p.is_featured DESC, p.created_at DESC
      `
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


/* BUSINESS PROPERTIES */
app.get("/api/properties/business", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        p.*,
        c.name AS city_name,
        pt.name AS type_name,
        ps.name AS status_name,
        pi.image_url AS cover_image
      FROM properties p
      LEFT JOIN cities c ON c.id = p.city_id
      LEFT JOIN property_types pt ON pt.id = p.property_type_id
      LEFT JOIN property_statuses ps ON ps.id = p.property_status_id
      LEFT JOIN property_images pi ON pi.property_id = p.id AND pi.is_cover = true
      WHERE LOWER(pt.name) IN ('bureau', 'commerce', 'local commercial')
        AND p.is_published = true
      ORDER BY p.created_at DESC
    `);

    res.json(result.rows);
  } catch (err) {
    console.error("BUSINESS ERROR:", err);
    res.status(500).json({ message: err.message });
  }
});
async function getMetaData(req, res) {
  try {
    const cities = await pool.query(
      "SELECT id, name, slug FROM cities ORDER BY name"
    );

    const statuses = await pool.query(
      "SELECT id, name, slug FROM property_statuses ORDER BY id"
    );

    const types = await pool.query(
      "SELECT id, name, slug FROM property_types ORDER BY id"
    );

    res.json({
      cities: cities.rows,
      types: types.rows,
      statuses: statuses.rows,
    });
  } catch (err) {
    console.error("META ERROR:", err);
    res.status(500).json({ message: err.message });
  }
}

app.get("/api/meta", getMetaData);
app.get("/api/filters", getMetaData);
/* PROPERTY DETAILS */
app.get("/api/properties/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const propertyResult = await pool.query(
      `
      SELECT 
        p.*,
        c.name AS city_name,
        pt.name AS type_name,
        ps.name AS status_name
      FROM properties p
      LEFT JOIN cities c ON c.id = p.city_id
      LEFT JOIN property_types pt ON pt.id = p.property_type_id
      LEFT JOIN property_statuses ps ON ps.id = p.property_status_id
      WHERE p.id = $1
      `,
      [id]
    );

    if (propertyResult.rows.length === 0) {
      return res.status(404).json({ message: "Annonce introuvable" });
    }

    const imagesResult = await pool.query(
      `
      SELECT *
      FROM property_images
      WHERE property_id = $1
      ORDER BY is_cover DESC, sort_order ASC
      `,
      [id]
    );

    res.json({
      property: propertyResult.rows[0],
      images: imagesResult.rows,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* CONTACT ACHAT / LOCATION */
app.post("/api/contact-requests", async (req, res) => {
  try {
    const { property_id, full_name, email, phone, subject, message } = req.body;

    if (!full_name || !email || !message) {
      return res.status(400).json({
        message: "Nom, email et message obligatoires",
      });
    }

    const result = await pool.query(
      `
      INSERT INTO contact_requests (
        property_id, full_name, email, phone, subject, message
      )
      VALUES ($1,$2,$3,$4,$5,$6)
      RETURNING *
      `,
      [
        property_id || null,
        full_name,
        email,
        phone || null,
        subject || "Demande d'information",
        message,
      ]
    );

    res.status(201).json({
      message: "Demande envoyée avec succès",
      contact: result.rows[0],
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* RESERVATION / RENDEZ-VOUS */
app.post("/api/appointments", async (req, res) => {
  try {
    const {
      property_id,
      full_name,
      email,
      phone,
      appointment_date,
      appointment_time,
      notes,
    } = req.body;

    if (!property_id || !full_name || !email || !appointment_date || !appointment_time) {
      return res.status(400).json({
        message: "Bien, nom, email, date et heure obligatoires",
      });
    }

    const result = await pool.query(
      `
      INSERT INTO appointments (
        property_id,
        full_name,
        email,
        phone,
        appointment_date,
        appointment_time,
        notes
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7)
      RETURNING *
      `,
      [
        property_id,
        full_name,
        email,
        phone || null,
        appointment_date,
        appointment_time,
        notes || null,
      ]
    );

    res.status(201).json({
      message: "Réservation enregistrée avec succès",
      appointment: result.rows[0],
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ADMIN - LIST RESERVATIONS */
app.get("/api/admin/reservations", auth, adminOnly, async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        a.*,
        p.title AS property_title,
        p.reference_code
      FROM appointments a
      LEFT JOIN properties p ON p.id = a.property_id
      ORDER BY a.created_at DESC
    `);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ADMIN - LIST CONTACT REQUESTS */
app.get("/api/admin/contacts", auth, adminOnly, async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        cr.*,
        p.title AS property_title,
        p.reference_code
      FROM contact_requests cr
      LEFT JOIN properties p ON p.id = cr.property_id
      ORDER BY cr.created_at DESC
    `);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ADMIN - LIST ALL PROPERTIES */
app.get("/api/admin/properties", auth, adminOnly, async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        p.*,
        c.name AS city_name,
        pt.name AS type_name,
        ps.name AS status_name,
        pi.image_url AS cover_image
      FROM properties p
      LEFT JOIN cities c ON c.id = p.city_id
      LEFT JOIN property_types pt ON pt.id = p.property_type_id
      LEFT JOIN property_statuses ps ON ps.id = p.property_status_id
      LEFT JOIN property_images pi ON pi.property_id = p.id AND pi.is_cover = true
      ORDER BY p.created_at DESC
    `);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ADMIN - UPDATE PROPERTY */
app.put("/api/admin/properties/:id", auth, adminOnly, async (req, res) => {
  try {
    const { id } = req.params;

    const {
      title,
      reference_code,
      description,
      price,
      surface_m2,
      bedrooms,
      bathrooms,
      garages,
      city_id,
      property_type_id,
      property_status_id,
      is_featured,
      is_published,
      is_furnished,
      has_garden,
      has_pool,
      has_terrace,
      has_elevator,
    } = req.body;

    const result = await pool.query(
      `
      UPDATE properties
      SET
        title=$1,
        reference_code=$2,
        description=$3,
        price=$4,
        surface_m2=$5,
        bedrooms=$6,
        bathrooms=$7,
        garages=$8,
        city_id=$9,
        property_type_id=$10,
        property_status_id=$11,
        is_featured=$12,
        is_published=$13,
        is_furnished=$14,
        has_garden=$15,
        has_pool=$16,
        has_terrace=$17,
        has_elevator=$18,
        updated_at=NOW()
      WHERE id=$19
      RETURNING *
      `,
      [
        title,
        reference_code,
        description,
        Number(price),
        surface_m2 ? Number(surface_m2) : null,
        bedrooms ? Number(bedrooms) : 0,
        bathrooms ? Number(bathrooms) : 0,
        garages ? Number(garages) : 0,
        city_id || null,
        property_type_id,
        property_status_id,
        Boolean(is_featured),
        Boolean(is_published),
        Boolean(is_furnished),
        Boolean(has_garden),
        Boolean(has_pool),
        Boolean(has_terrace),
        Boolean(has_elevator),
        id,
      ]
    );

    res.json({
      message: "Annonce modifiée avec succès",
      property: result.rows[0],
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ADMIN - DELETE PROPERTY */
app.delete("/api/admin/properties/:id", auth, adminOnly, async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query("DELETE FROM properties WHERE id=$1", [id]);

    res.json({ message: "Annonce supprimée avec succès" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


app.listen(PORT, () => {
  console.log(`Aura Casa API running on port ${PORT}`);
});