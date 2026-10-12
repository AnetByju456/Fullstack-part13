# Full Stack Open — Part 13

This repository contains my solutions and work for Full Stack Open Part 13: Using Relational Databases.

## Technologies

- Node.js
- PostgreSQL
- Sequelize ORM
- JWT Authentication
- Docker
- Git and GitHub

## Database Setup

- Database: PostgreSQL
- Hosting: Aiven
- Database connection: Verified using the PostgreSQL `psql` client through Docker
- Secure connection: SSL/TLS

## Implemented Features

- User creation with hashed passwords using bcrypt
- User login with JWT authentication
- Blog ownership: blogs are associated with the authenticated user
- Protected blog creation using token-based authentication

The database credentials and authentication secret are stored separately and are not committed to this repository.