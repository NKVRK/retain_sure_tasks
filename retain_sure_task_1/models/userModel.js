import sqlite3 from 'sqlite3';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';

dotenv.config();
const db = new sqlite3.Database('users.db');

// Get all users from the database
export const getAllUsersFromDb = () => {
  return new Promise((resolve, reject) => {
    db.all('SELECT id,name,email FROM users', [], (err, rows) => { // avoid passing password since it is hashed
      if (err) reject(err);
      resolve(rows);
    });
  });
};

// Get a user by ID
export const getUserByIdFromDb = (id) => {
  return new Promise((resolve, reject) => {
    db.get('SELECT id,name,email FROM users WHERE id = ?', [id], (err, row) => { // avoid passing password since it is hashed
      if (err) reject(err);
      resolve(row);
    });
  });
};

// Get a user by ID
export const getUserByEmailFromDb = (email) => {
  return new Promise((resolve, reject) => {
    db.get('SELECT id,name,email FROM users WHERE email = ?', [email], (err, row) => { // avoid passing password since it is hashed
      if (err) reject(err);
      resolve(row);
    });
  });
};

// Create a new user and Hashing password before storing in DB
export const createUserInDb = (name, email, password) => {
  return new Promise((resolve, reject) => {
    bcrypt.hash(password, parseInt(process.env.SaltRounds), (err, hashedPassword) => {
      if (err) reject(err);
      db.run(
        'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
        [name, email, hashedPassword],
        function (err) {
          if (err) reject(err);
          resolve({ id: this.lastID, name, email });
        }
      );
    });
  });
};

// Update an existing user with flexible fields
export const updateUserInDb = (id, name, email, password) => {
  return new Promise((resolve, reject) => {
    let updates = [];
    let values = [];

    // Check if a field is provided and prepare the update
    if (name) {
      updates.push('name = ?');
      values.push(name);
    }
    if (email) {
      updates.push('email = ?');
      values.push(email);
    }
    
    // If password is provided, hash it and add to updates
    if (password) {
      bcrypt.hash(password, parseInt(process.env.SaltRounds), (err, hashedPassword) => {
        if (err) return reject(err);
        updates.push('password = ?');
        values.push(hashedPassword);

        // Run the update query after hashing is done
        db.run(
          `UPDATE users SET ${updates.join(', ')} WHERE id = ?`,
          [...values, id],
          function (err) {
            if (err) return reject(err);
            resolve(this.changes); // Resolving with the number of rows changed
          }
        );
      });
    } else {
      // If no password is provided, run the query without password
      if (updates.length > 0) {
        db.run(
          `UPDATE users SET ${updates.join(', ')} WHERE id = ?`,
          [...values, id],
          function (err) {
            if (err) return reject(err);
            resolve(this.changes); // Resolving with the number of rows changed
          }
        );
      } else {
        resolve(0); // No updates made
      }
    }
  });
};


// Delete a user
export const deleteUserFromDb = (id) => {
  return new Promise((resolve, reject) => {
    db.run('DELETE FROM users WHERE id = ?', [id], function (err) {
      if (err) reject(err);
      resolve(this.changes);
    });
  });
};

// Search users by name
export const searchUsersInDb = (name) => {
  return new Promise((resolve, reject) => {
    db.all('SELECT id,name,email FROM users WHERE name LIKE ?', [`%${name}%`], (err, rows) => {
      if (err) reject(err);
      resolve(rows);
    });
  });
};

// Login user by email and password and Compare hashed password for login
export const loginUserFromDb = (email, password) => {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM users WHERE email = ?', [email], (err, row) => {
      if (err) reject(err);
      if (!row) return resolve(null); // User not found
      bcrypt.compare(password, row.password, (err, isMatch) => {
        if (err) reject(err);
        if (isMatch) {
          resolve(row); // User matched
        } else {
          resolve(null); // Incorrect password
        }
      });
    });
  });
};
