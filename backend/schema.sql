-- MySQL Schema setup script for BiteSwift database.
-- Run this directly in your MySQL database instance client.

CREATE DATABASE IF NOT EXISTS foodapp_db;
USE foodapp_db;

-- 1. Create restaurants table
CREATE TABLE IF NOT EXISTS restaurants (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    rating FLOAT DEFAULT 4.5,
    reviews INT DEFAULT 0,
    time VARCHAR(30) NOT NULL,
    price VARCHAR(10) DEFAULT '$$',
    image VARCHAR(255) NOT NULL,
    is_promo BOOLEAN DEFAULT FALSE,
    discount VARCHAR(100) NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Create menu_items table
CREATE TABLE IF NOT EXISTS menu_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    restaurant_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    description VARCHAR(255) NOT NULL,
    price FLOAT NOT NULL,
    image VARCHAR(255) NOT NULL,
    CONSTRAINT fk_restaurant FOREIGN KEY (restaurant_id) 
        REFERENCES restaurants(id) 
        ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
