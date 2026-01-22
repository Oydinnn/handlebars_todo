-- Active: 1766419843621@@127.0.0.1@5433@todo
create database todo;

CREATE TABLE todo(
  id SERIAL PRIMARY KEY,
  title VARCHAR(255),
  completed BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT (CURRENT_TIMESTAMP)
)

SELECT * from todo;