-- =========================================================
-- AURA_CASA - PostgreSQL Database Schema 
-- =========================================================

-- Important: enable pg_trgm BEFORE trigram indexes
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- =========================================================
-- 1) USERS
-- =========================================================
CREATE TABLE IF NOT EXISTS users (
    id BIGSERIAL PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(180) NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    phone VARCHAR(30),
    role VARCHAR(20) NOT NULL CHECK (role IN ('admin', 'agent', 'client')),
    avatar_url TEXT,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- =========================================================
-- 2) CITIES
-- =========================================================
CREATE TABLE IF NOT EXISTS cities (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL UNIQUE,
    slug VARCHAR(120) NOT NULL UNIQUE,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- =========================================================
-- 3) AGENCIES
-- =========================================================
CREATE TABLE IF NOT EXISTS agencies (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(180) NOT NULL,
    slug VARCHAR(180) NOT NULL UNIQUE,
    email VARCHAR(180),
    phone VARCHAR(30),
    address TEXT,
    city_id BIGINT,
    logo_url TEXT,
    description TEXT,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
    CONSTRAINT fk_agencies_city
        FOREIGN KEY (city_id) REFERENCES cities(id) ON DELETE SET NULL
);

-- =========================================================
-- 4) AGENTS
-- =========================================================
CREATE TABLE IF NOT EXISTS agents (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    agency_id BIGINT REFERENCES agencies(id) ON DELETE SET NULL,
    job_title VARCHAR(120),
    bio TEXT,
    experience_years INT DEFAULT 0,
    is_verified BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- =========================================================
-- 5) PROPERTY TYPES
-- =========================================================
CREATE TABLE IF NOT EXISTS property_types (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(80) NOT NULL UNIQUE,
    slug VARCHAR(80) NOT NULL UNIQUE
);

-- =========================================================
-- 6) PROPERTY STATUSES
-- =========================================================
CREATE TABLE IF NOT EXISTS property_statuses (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(80) NOT NULL UNIQUE,
    slug VARCHAR(80) NOT NULL UNIQUE
);

-- =========================================================
-- 7) PROPERTIES
-- =========================================================
CREATE TABLE IF NOT EXISTS properties (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(220) NOT NULL,
    slug VARCHAR(240) NOT NULL UNIQUE,
    reference_code VARCHAR(80) NOT NULL UNIQUE,
    description TEXT NOT NULL,

    price NUMERIC(14,2) NOT NULL,
    surface_m2 NUMERIC(10,2),
    land_surface_m2 NUMERIC(10,2),

    bedrooms INT NOT NULL DEFAULT 0,
    bathrooms INT NOT NULL DEFAULT 0,
    garages INT NOT NULL DEFAULT 0,
    floor_number INT,
    year_built INT,

    address TEXT,
    zip_code VARCHAR(20),
    latitude DECIMAL(10,7),
    longitude DECIMAL(10,7),

    city_id BIGINT REFERENCES cities(id) ON DELETE SET NULL,
    property_type_id BIGINT NOT NULL REFERENCES property_types(id),
    property_status_id BIGINT NOT NULL REFERENCES property_statuses(id),
    agency_id BIGINT REFERENCES agencies(id) ON DELETE SET NULL,
    agent_id BIGINT REFERENCES agents(id) ON DELETE SET NULL,
    owner_user_id BIGINT REFERENCES users(id) ON DELETE SET NULL,

    is_featured BOOLEAN NOT NULL DEFAULT FALSE,
    is_published BOOLEAN NOT NULL DEFAULT TRUE,

    is_furnished BOOLEAN NOT NULL DEFAULT FALSE,
    has_garden BOOLEAN NOT NULL DEFAULT FALSE,
    has_pool BOOLEAN NOT NULL DEFAULT FALSE,
    has_terrace BOOLEAN NOT NULL DEFAULT FALSE,
    has_elevator BOOLEAN NOT NULL DEFAULT FALSE,

    energy_class VARCHAR(10),
    published_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- =========================================================
-- 8) PROPERTY IMAGES
-- =========================================================
CREATE TABLE IF NOT EXISTS property_images (
    id BIGSERIAL PRIMARY KEY,
    property_id BIGINT NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    alt_text VARCHAR(200),
    sort_order INT NOT NULL DEFAULT 0,
    is_cover BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- =========================================================
-- 9) PROPERTY FEATURES
-- =========================================================
CREATE TABLE IF NOT EXISTS property_features (
    id BIGSERIAL PRIMARY KEY,
    property_id BIGINT NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
    feature_name VARCHAR(120) NOT NULL,
    feature_value VARCHAR(200),
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- =========================================================
-- 10) FAVORITES
-- =========================================================
CREATE TABLE IF NOT EXISTS favorites (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    property_id BIGINT NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    UNIQUE(user_id, property_id)
);

-- =========================================================
-- 11) CONTACT REQUESTS
-- =========================================================
CREATE TABLE IF NOT EXISTS contact_requests (
    id BIGSERIAL PRIMARY KEY,
    property_id BIGINT REFERENCES properties(id) ON DELETE SET NULL,
    agency_id BIGINT REFERENCES agencies(id) ON DELETE SET NULL,
    agent_id BIGINT REFERENCES agents(id) ON DELETE SET NULL,

    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(180) NOT NULL,
    phone VARCHAR(30),
    subject VARCHAR(200),
    message TEXT NOT NULL,

    status VARCHAR(30) NOT NULL DEFAULT 'new'
        CHECK (status IN ('new', 'read', 'replied', 'archived')),

    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- =========================================================
-- 12) APPOINTMENTS
-- =========================================================
CREATE TABLE IF NOT EXISTS appointments (
    id BIGSERIAL PRIMARY KEY,
    property_id BIGINT NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
    user_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
    agent_id BIGINT REFERENCES agents(id) ON DELETE SET NULL,

    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(180) NOT NULL,
    phone VARCHAR(30),

    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,

    status VARCHAR(30) NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),

    notes TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- =========================================================
-- 13) REVIEWS
-- =========================================================
CREATE TABLE IF NOT EXISTS reviews (
    id BIGSERIAL PRIMARY KEY,
    property_id BIGINT REFERENCES properties(id) ON DELETE CASCADE,
    user_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
    rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment TEXT,
    is_approved BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- =========================================================
-- 14) AUDIT LOGS
-- =========================================================
CREATE TABLE IF NOT EXISTS audit_logs (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
    action VARCHAR(120) NOT NULL,
    entity_type VARCHAR(80) NOT NULL,
    entity_id BIGINT,
    metadata JSONB,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- =========================================================
-- 15) NORMAL INDEXES
-- =========================================================
CREATE INDEX IF NOT EXISTS idx_properties_city_id
ON properties(city_id);

CREATE INDEX IF NOT EXISTS idx_properties_type_id
ON properties(property_type_id);

CREATE INDEX IF NOT EXISTS idx_properties_status_id
ON properties(property_status_id);

CREATE INDEX IF NOT EXISTS idx_properties_price
ON properties(price);

CREATE INDEX IF NOT EXISTS idx_properties_surface
ON properties(surface_m2);

CREATE INDEX IF NOT EXISTS idx_properties_bedrooms
ON properties(bedrooms);

CREATE INDEX IF NOT EXISTS idx_properties_featured
ON properties(is_featured);

CREATE INDEX IF NOT EXISTS idx_properties_published
ON properties(is_published);

CREATE INDEX IF NOT EXISTS idx_properties_created_at
ON properties(created_at);

-- =========================================================
-- 16) TRIGRAM INDEXES
-- =========================================================
CREATE INDEX IF NOT EXISTS idx_properties_title_trgm
ON properties USING gin (title gin_trgm_ops);

CREATE INDEX IF NOT EXISTS idx_properties_reference_trgm
ON properties USING gin (reference_code gin_trgm_ops);

-- =========================================================
-- 17) DEFAULT DATA
-- =========================================================
INSERT INTO property_statuses (name, slug) VALUES
('À vendre', 'vente'),
('À louer', 'location'),
('Vendu', 'vendu'),
('Loué', 'loue')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO property_types (name, slug) VALUES
('Appartement', 'appartement'),
('Villa', 'villa'),
('Maison', 'maison'),
('Terrain', 'terrain'),
('Local commercial', 'local-commercial')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO cities (name, slug) VALUES
('Hammam Sousse', 'hammam-sousse'),
('Chott Mariem', 'chott-mariem'),
('Sahloul 4', 'sahloul-4'),
('Sousse Medina', 'sousse-medina'),
('Kantaoui', 'kantaoui')
ON CONFLICT (slug) DO NOTHING;
INSERT INTO property_types (name, slug)
VALUES 
('Bureau', 'bureau'),
('Commerce', 'commerce'),
('Local commercial', 'local-commercial')
ON CONFLICT (slug) DO NOTHING;
INSERT INTO cities (name, slug) VALUES
('Msaken', 'msaken'),
('Messadine', 'messadine'),
('Akouda', 'akouda'),
('Kalaâ Kebira', 'kalaa-kebira'),
('Kalaâ Sghira', 'kalaa-sghira'),
('Zaouiet Sousse', 'zaouiet-sousse'),
('Ezzouhour Sousse', 'ezzouhour-sousse'),
('Bouhsina', 'bouhsina'),
('Khzema', 'khzema'),
('Sahloul', 'sahloul'),
('Sahloul 1', 'sahloul-1'),
('Sahloul 2', 'sahloul-2'),
('Sahloul 3', 'sahloul-3'),
('Sahloul 4', 'sahloul-4'),
('Hammam Sousse', 'hammam-sousse'),
('Khezama Est', 'khezama-est'),
('Khezama Ouest', 'khezama-ouest'),
('Cité Riadh', 'cite-riadh'),
('Bouficha', 'bouficha'),
('Enfidha', 'enfidha'),
('Hergla', 'hergla'),
('Chott Mariem', 'chott-mariem'),
('Tantana', 'tantana'),
('Kantaoui', 'kantaoui'),
('Sousse Medina', 'sousse-medina')
ON CONFLICT (slug) DO NOTHING;
