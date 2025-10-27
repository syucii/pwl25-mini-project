import { pool } from "../config/db.js";

export const EventModel = {
  async findAll() {
    const [rows] = await pool.query("SELECT * FROM events ORDER BY event_date ASC, id DESC");
    return rows;
  },

  async findById(id) {
    const [rows] = await pool.query("SELECT * FROM events WHERE id = ?", [id]);
    return rows[0] || null;
  },

async create ({ title, location, event_date, ticket_price, seats }) {
    const [result] = await pool.query(
      "INSERT INTO events (title, location, event_date, ticket_price, seats) VALUES (?, ?, ?, ?, ?)",
      [title, location, event_date, ticket_price, seats]
    );
    return { id: result.insertId, title, location, event_date, ticket_price, seats };
  }, 

  async update (id, { title, location, event_date, ticket_price, seats }) {
    const [result] = await pool.query(
      "UPDATE events SET title = ?, location = ?, event_date = ?, ticket_price = ?, seats = ? WHERE id = ?",
      [title, location, event_date, ticket_price, seats, id]
    );
    return result.affectedRows > 0
  },

  async remove (id) {
    const [result] = await pool.query("DELETE FROM events WHERE id = ?", [id]);
    return result.affectedRows > 0
  },
};
 

