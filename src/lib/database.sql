-- Esquema de base de datos para ComunaClick en SQL (compatible con MySQL/PostgreSQL)
-- Este archivo define la estructura completa y normalizada de la base de datos.

-- -----------------------------------------------------
-- Tabla `users`
-- Almacena la información de todos los usuarios, tanto clientes como dueños de negocios.
-- -----------------------------------------------------
CREATE TABLE users (
    id VARCHAR(255) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL COMMENT 'Hash de la contraseña para seguridad',
    role ENUM('customer', 'business_owner') NOT NULL DEFAULT 'customer',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- -----------------------------------------------------
-- Tabla `businesses`
-- Contiene toda la información de los negocios registrados.
-- -----------------------------------------------------
CREATE TABLE businesses (
    id VARCHAR(255) PRIMARY KEY,
    owner_id VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL,
    category ENUM('restaurant', 'pharmacy', 'hairdresser', 'store') NOT NULL,
    description TEXT,
    address VARCHAR(255),
    contact_phone VARCHAR(50),
    contact_email VARCHAR(255),
    contact_website VARCHAR(255),
    coords_lat DECIMAL(10, 8),
    coords_lng DECIMAL(11, 8),
    image_id VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX(category)
);


-- -----------------------------------------------------
-- Tabla `products`
-- Catálogo de productos que vende cada negocio.
-- -----------------------------------------------------
CREATE TABLE products (
    id VARCHAR(255) PRIMARY KEY,
    business_id VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    category VARCHAR(255),
    stock INT DEFAULT 0,
    image_id VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE
);


-- -----------------------------------------------------
-- Tabla `services`
-- Catálogo de servicios que ofrece cada negocio.
-- -----------------------------------------------------
CREATE TABLE services (
    id VARCHAR(255) PRIMARY KEY,
    business_id VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    duration INT NOT NULL COMMENT 'Duración del servicio en minutos',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE
);


-- -----------------------------------------------------
-- Tabla `business_hours`
-- Horarios de atención de los negocios. Un negocio puede tener varias entradas.
-- -----------------------------------------------------
CREATE TABLE business_hours (
    id INT AUTO_INCREMENT PRIMARY KEY,
    business_id VARCHAR(255) NOT NULL,
    day_range VARCHAR(100) NOT NULL COMMENT 'Ej: Lunes-Viernes, Sábado',
    time_range VARCHAR(100) NOT NULL COMMENT 'Ej: 09:00 - 21:00, Cerrado',
    FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE
);


-- -----------------------------------------------------
-- Tabla `appointments`
-- Almacena las citas agendadas para los servicios.
-- -----------------------------------------------------
CREATE TABLE appointments (
    id VARCHAR(255) PRIMARY KEY COMMENT 'ID de reserva único',
    customer_id VARCHAR(255) NOT NULL,
    business_id VARCHAR(255) NOT NULL,
    service_id VARCHAR(255) NOT NULL,
    professional VARCHAR(255),
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    status ENUM('pending', 'confirmed', 'completed', 'cancelled') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES users(id),
    FOREIGN KEY (business_id) REFERENCES businesses(id),
    FOREIGN KEY (service_id) REFERENCES services(id)
);


-- -----------------------------------------------------
-- Tabla `orders`
-- Registra los pedidos de productos de los clientes.
-- -----------------------------------------------------
CREATE TABLE orders (
    id VARCHAR(255) PRIMARY KEY,
    customer_id VARCHAR(255) NOT NULL,
    business_id VARCHAR(255) NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    status ENUM('pending', 'completed', 'cancelled') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES users(id),
    FOREIGN KEY (business_id) REFERENCES businesses(id)
);


-- -----------------------------------------------------
-- Tabla `order_items`
-- Detalla cada producto dentro de un pedido.
-- -----------------------------------------------------
CREATE TABLE order_items (
    id VARCHAR(255) PRIMARY KEY,
    order_id VARCHAR(255) NOT NULL,
    product_id VARCHAR(255) NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL COMMENT 'Precio del producto al momento de la compra',
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id)
);