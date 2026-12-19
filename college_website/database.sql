-- database.sql
-- Import this file in phpMyAdmin (Import tab) to create the database and the table.

CREATE DATABASE IF NOT EXISTS college_db;
USE college_db;

CREATE TABLE IF NOT EXISTS admissions (
    id INT NOT NULL AUTO_INCREMENT,
    student_name VARCHAR(100) NOT NULL,
    roll_number VARCHAR(20) NOT NULL,
    email VARCHAR(100) NOT NULL,
    mobile VARCHAR(10) NOT NULL,
    course VARCHAR(20) NOT NULL,
    gender VARCHAR(10) NOT NULL,
    PRIMARY KEY (id)
);
