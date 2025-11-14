
CREATE DATABASE IF NOT EXISTS clinica;
USE clinica;

CREATE TABLE usuarios(
 id INT AUTO_INCREMENT PRIMARY KEY,
 nome VARCHAR(100),
 rg VARCHAR(20),
 email VARCHAR(100),
 senha VARCHAR(100)
);

CREATE TABLE procedimentos(
 id INT AUTO_INCREMENT PRIMARY KEY,
 nome VARCHAR(100)
);
INSERT INTO procedimentos(nome) VALUES ('Limpeza'),('Extração'),('Canal');

CREATE TABLE planos_de_saude(
 id INT AUTO_INCREMENT PRIMARY KEY,
 nome VARCHAR(100)
);
INSERT INTO planos_de_saude(nome) VALUES ('Unimed'),('Bradesco'),('Amil');

CREATE TABLE paciente(
 id INT AUTO_INCREMENT PRIMARY KEY,
 nome VARCHAR(100),
 procedimento_id INT,
 plano_id INT
);
