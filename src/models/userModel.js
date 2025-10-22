// Minimal user model helpers (SQL queries centralized)
export const createUserQuery = 'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id, username, email, role, avatar_url';
