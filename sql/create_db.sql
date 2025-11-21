CREATE DATABASE IF NOT EXISTS inventario;
USE inventario;

CREATE TABLE IF NOT EXISTS inventario (
  id INT AUTO_INCREMENT PRIMARY KEY,
  codigo VARCHAR(100) NOT NULL,
  nombre VARCHAR(150) NOT NULL,
  cantidad INT NOT NULL DEFAULT 0,
  fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario VARCHAR(100) UNIQUE,
  password VARCHAR(200),
  rol ENUM('admin','usuario') DEFAULT 'usuario'
);

-- Usuario por defecto (contraseña: admin123) -- recuerda cambiarla
-- Para insertar, primero hashea la contraseña con bcrypt o usa el script de registro
