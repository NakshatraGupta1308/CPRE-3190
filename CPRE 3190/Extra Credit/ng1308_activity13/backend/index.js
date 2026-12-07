/*
  Author: Nakshatra Gupta
  ISU Netid: ng1308@iastate.edu
  Date: Dec 03, 2026
  Activity 13 - Request Methods GET, POST, PUT, DELETE using Express and MySQL
  Database: secoms319   Table: fakestore_catalog
*/
const express = require("express");
const db = require("./db.js");
const cors = require("cors");

const app = express();
const PORT = 8081;

app.use(cors());
app.use(express.json());

// GET /catalog - read all products
app.get("/catalog", async (req, res) => {
  try {
    const query = "SELECT * FROM fakestore_catalog";
    const [result] = await db.query(query); // Execute the query and wait for the result
    console.log("Success in Reading MySQL");
    res.status(200).send(result); // Send the results as the response
  } catch (err) {
    console.error("Error in Reading MySQL :", err);
    res.status(500).send({ error: "An error occurred while fetching items." });
  }
});

// GET /catalog/:id - read one product
app.get("/catalog/:id", async (req, res) => {
  try {
    // Read id from frontend
    const id = req.params.id;
    const query = "SELECT * FROM fakestore_catalog WHERE id = ?";
    const [result] = await db.query(query, [id]); // Use an array for parameters, even if it's just one
    console.log("Success in Reading MySQL");
    res.status(200).send(result);
  } catch (err) {
    console.error("Error in Reading MySQL :", err);
    res.status(500).send({ error: "An error occurred while fetching items." });
  }
});

// POST /catalog - add a new product
app.post("/catalog", async (req, res) => {
  try {
    // Validate if body contains data
    if (!req.body || Object.keys(req.body).length === 0) {
      const msg = "POST:Bad request: No data provided.";
      console.log(msg);
      return res.status(400).send({ error: msg });
    }

    // Check if the table exists
    const [tableExists] = await db.query("SHOW TABLES LIKE 'fakestore_catalog'");
    if (tableExists.length === 0) {
      const msg = "POST:Table does not exist";
      console.log(msg);
      return res.status(404).send({ error: msg });
    }

    // Check if the 'product' exists
    const itemId = req.body.id;
    const [productExists] = await db.query(
      "SELECT * FROM fakestore_catalog WHERE id = ?",
      [itemId]
    );
    if (productExists.length > 0) {
      // Item exists
      const msg = "POST:Item already exists";
      console.log(msg);
      return res.status(409).send({ error: msg });
    }

    // Proceed to add new item
    const { id, title, price, description, category, image, rating } = req.body;
    const insertSql =
      "INSERT INTO fakestore_catalog (id, title, price, description, category, image, rating) VALUES (?, ?, ?, ?, ?, ?, ?)";
    const [insertResult] = await db.query(insertSql, [
      id,
      title,
      price,
      description,
      category,
      image,
      rating,
    ]);

    // success
    const msg = "POST:Success in Posting MySQL, rows added: " + insertResult.affectedRows;
    console.log(msg);
    return res.status(200).send({ success: msg });
  } catch (err) {
    const msg = "POST: An ERROR occurred in Post " + err;
    console.error(msg);
    res.status(500).send({ error: msg });
  }
});

// DELETE /catalog/:id - remove a product
app.delete("/catalog/:id", async (req, res) => {
  try {
    // Read id from frontend
    const itemId = req.params.id;

    // Verify if item already exists
    console.log("DELETE DELETE DELETE ", itemId);
    const [productExists] = await db.query(
      "SELECT * FROM fakestore_catalog WHERE id = ?",
      [itemId]
    );
    if (productExists.length <= 0) {
      // Item does NOT exist
      const msg = "DELETE:Item " + itemId + " does NOT exist";
      console.log(msg);
      return res.status(409).send({ error: msg });
    }

    // Proceed to delete it
    const [deleteResult] = await db.query(
      "DELETE FROM fakestore_catalog WHERE id = ?",
      [itemId]
    );

    // success
    const msg = "Success in DELETE item " + itemId + ", rows deleted: " + deleteResult.affectedRows;
    console.log(msg);
    return res.status(200).send({ success: msg });
  } catch (err) {
    const msg = "DELETE: An ERROR occurred in Delete " + err;
    console.error(msg);
    res.status(500).send({ error: msg });
  }
});

// PUT /catalog/:id - update a product (any field, e.g. just the price)
app.put("/catalog/:id", async (req, res) => {
  try {
    // Read id from frontend and verify if item exists
    const itemId = req.params.id;
    const [productExists] = await db.query(
      "SELECT * FROM fakestore_catalog WHERE id = ?",
      [itemId]
    );
    if (productExists.length <= 0) {
      // Item does NOT exist
      const msg = "PUT:Item does NOT exist";
      console.log(msg);
      return res.status(409).send({ error: msg });
    }

    // Load body in local variables.
    // Fields missing from the body keep their current value, so you can send only { "price": 5.15 }.
    const current = productExists[0];
    const body = req.body || {};
    const title = body.title ?? current.title;
    const price = body.price ?? current.price;
    const description = body.description ?? current.description;
    const category = body.category ?? current.category;
    const image = body.image ?? current.image;
    const rating = body.rating ?? current.rating;

    // Update MySQL
    const updateSql =
      "UPDATE fakestore_catalog SET title=?, price=?, description=?, category=?, image=?, rating=? WHERE id=?";
    const [updateResult] = await db.query(updateSql, [
      title,
      price,
      description,
      category,
      image,
      rating,
      itemId,
    ]);

    // success
    const msg = "Success in UPDATE item " + itemId + ", rows changed: " + updateResult.changedRows;
    console.log(msg);
    return res.status(200).send({ success: msg });
  } catch (err) {
    const msg = "PUT: An ERROR occurred in Update " + err;
    console.error(msg);
    res.status(500).send({ error: msg });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
