-- Esquema de base de datos para ComunaClick en MySQL

-- Tabla principal para los negocios
CREATE TABLE businesses (
    id VARCHAR(255) PRIMARY KEY,
    slug VARCHAR(255) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL,
    rut VARCHAR(20) NOT NULL UNIQUE,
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
    INDEX(category)
);

-- Tabla para los productos que vende un negocio
CREATE TABLE products (
    id VARCHAR(255) PRIMARY KEY,
    business_id VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price INT NOT NULL,
    image_id VARCHAR(255),
    FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE
);

-- Tabla para los servicios que ofrece un negocio
CREATE TABLE services (
    id VARCHAR(255) PRIMARY KEY,
    business_id VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price INT NOT NULL,
    duration_minutes INT NOT NULL COMMENT 'Duración del servicio en minutos',
    FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE
);

-- Tabla para almacenar los horarios de los negocios
-- Un negocio puede tener varias entradas aquí para diferentes rangos de días
CREATE TABLE business_hours (
    id INT AUTO_INCREMENT PRIMARY KEY,
    business_id VARCHAR(255) NOT NULL,
    day_range VARCHAR(100) NOT NULL COMMENT 'Ej: Lunes-Viernes, Sábado',
    time_range VARCHAR(100) NOT NULL COMMENT 'Ej: 09:00 - 21:00, Cerrado',
    FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE
);

-- Tabla para los profesionales/empleados de un negocio (ej: peluqueros)
CREATE TABLE business_professionals (
    id INT AUTO_INCREMENT PRIMARY KEY,
    business_id VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE
);

-- Tabla para las citas agendadas
CREATE TABLE appointments (
    id VARCHAR(255) PRIMARY KEY COMMENT 'ID de reserva único',
    business_id VARCHAR(255) NOT NULL,
    service_id VARCHAR(255) NOT NULL,
    professional_id INT,
    customer_name VARCHAR(255) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    appointment_datetime DATETIME NOT NULL,
    status ENUM('confirmed', 'cancelled', 'completed') DEFAULT 'confirmed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (business_id) REFERENCES businesses(id),
    FOREIGN KEY (service_id) REFERENCES services(id),
    FOREIGN KEY (professional_id) REFERENCES business_professionals(id)
);
