const db = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  // Find user by email
  static async findByEmail(email) {
    const [rows] = await db.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    return rows[0];
  }

  // Find user by ID
  static async findById(id) {
    const [rows] = await db.execute(
      'SELECT id, name, email, college, profile_picture, auth_provider, is_verified, created_at FROM users WHERE id = ?',
      [id]
    );
    return rows[0];
  }

  // Find user by Google ID
  static async findByGoogleId(googleId) {
    const [rows] = await db.execute(
      'SELECT * FROM users WHERE google_id = ?',
      [googleId]
    );
    return rows[0];
  }

  // Create new user (local auth)
  static async create({ name, email, password, college }) {
    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await db.execute(
      'INSERT INTO users (name, email, password, college, auth_provider) VALUES (?, ?, ?, ?, ?)',
      [name, email, hashedPassword, college || null, 'local']
    );

    // Create user progress entry
    await db.execute(
      'INSERT INTO user_progress (user_id) VALUES (?)',
      [result.insertId]
    );

    return result.insertId;
  }

  // Create user via Google OAuth
  static async createFromGoogle({ googleId, name, email, profilePicture }) {
    const [result] = await db.execute(
      'INSERT INTO users (name, email, google_id, profile_picture, auth_provider, is_verified) VALUES (?, ?, ?, ?, ?, ?)',
      [name, email, googleId, profilePicture, 'google', true]
    );

    // Create user progress entry
    await db.execute(
      'INSERT INTO user_progress (user_id) VALUES (?)',
      [result.insertId]
    );

    return result.insertId;
  }

  // Compare password
  static async comparePassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  // Get user progress
  static async getProgress(userId) {
    const [rows] = await db.execute(
      'SELECT * FROM user_progress WHERE user_id = ?',
      [userId]
    );
    return rows[0];
  }

  // Update user progress
  static async updateProgress(userId, progressData) {
    const { tests_taken, mock_interviews, skills_mastered, target_companies } = progressData;

    await db.execute(
      'UPDATE user_progress SET tests_taken = ?, mock_interviews = ?, skills_mastered = ?, target_companies = ? WHERE user_id = ?',
      [tests_taken, mock_interviews, skills_mastered, target_companies, userId]
    );
  }

  // Update user profile
  static async updateProfile(userId, { name, college }) {
    await db.execute(
      'UPDATE users SET name = ?, college = ? WHERE id = ?',
      [name, college, userId]
    );
  }
}

module.exports = User;
