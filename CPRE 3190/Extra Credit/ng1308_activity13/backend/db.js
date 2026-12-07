/*
  Author: Nakshatra Gupta
  ISU Netid: ng1308@iastate.edu
  Date: Dec 03, 2026
  db.js - MySQL connection pool for database secoms319
*/
const mysql = require("mysql2/promise");

// Put the password of your MySQL root account here,
// or set it in the MYSQL_PASSWORD environment variable before starting the server.
const db = mysql.createPool({
  host: "127.0.0.1",
  user: process.env.MYSQL_USER || "root",
  password: process.env.MYSQL_PASSWORD || "",
  database: "secoms319",
});

module.exports = db;
