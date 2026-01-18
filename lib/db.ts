// Server-side database module - synchronous wrapper
// This should only be imported in API routes and server components

let db: any = null;

function initializeDB() {
  if (db) return db;
  
  try {
    // Use require for synchronous loading (only works on server)
    const Database = require('better-sqlite3');
    const path = require('path');
    const dbPath = process.env.DATABASE_PATH || path.join(process.cwd(), 'data', 'martcrm.db');
    db = new Database(dbPath);
    db.pragma('journal_mode = WAL');
    return db;
  } catch (error) {
    console.error('Failed to initialize database:', error);
    throw error;
  }
}

// User queries
export const userQueries = {
  findByEmail: (email: string) => {
    try {
      const database = initializeDB();
      const stmt = database.prepare('SELECT * FROM users WHERE email = ?');
      return stmt.get(email) || null;
    } catch (error) {
      console.error('Error finding user by email:', error);
      return null;
    }
  },
  
  create: (email: string, password: string, firstName: string, lastName: string) => {
    try {
      const database = initializeDB();
      const id = `user_${Date.now()}`;
      const stmt = database.prepare(
        'INSERT INTO users (id, email, password, firstName, lastName) VALUES (?, ?, ?, ?, ?)'
      );
      stmt.run(id, email, password, firstName, lastName);
      return { id, email, firstName, lastName };
    } catch (error) {
      console.error('Error creating user:', error);
      return null;
    }
  },
  
  update: (id: string, data: any) => {
    try {
      const database = initializeDB();
      const updates = Object.keys(data).map(key => `${key} = ?`).join(', ');
      const values = Object.values(data);
      const stmt = database.prepare(`UPDATE users SET ${updates} WHERE id = ?`);
      stmt.run(...values, id);
      return { id, ...data };
    } catch (error) {
      console.error('Error updating user:', error);
      return null;
    }
  },
  
  findById: (id: string) => {
    try {
      const database = initializeDB();
      const stmt = database.prepare('SELECT * FROM users WHERE id = ?');
      return stmt.get(id) || null;
    } catch (error) {
      console.error('Error finding user by id:', error);
      return null;
    }
  },
};

// Contact queries
export const contactQueries = {
  find: () => {
    return [];
  },
  create: (data: any) => {
    return null;
  },
  listByUser: (userId: string, skip: number = 0, take: number = 10) => {
    return [];
  },
};

// Deal queries
export const dealQueries = {
  find: () => {
    return [];
  },
};

// Subscription queries
export const subscriptionQueries = {
  find: () => {
    return [];
  },
};

// Payment queries
export const paymentQueries = {
  find: () => {
    return [];
  },
};
