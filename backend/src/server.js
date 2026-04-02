const express = require('express');
const app = express();
const db = require('./db');
const cors = require('cors');

app.use(cors());
app.use(express.json()); // IMPORTANT: This lets the server read the data from React

const port = 3000;

// --- 1. CUSTOMERS TABLE (Add New) ---
app.post('/add-customer', (req, res) => {
    const { fname, lname, location, phone, pcode, onum } = req.body;
    const sql = "INSERT INTO customer (cust_fname, cust_lname, location, telephone, productcode, order_number) VALUES (?, ?, ?, ?, ?, ?)";
    
    db.query(sql, [fname, lname, location, phone, pcode, onum], (err, result) => {
        if (err) return res.status(500).send(err);
        res.send({ message: "Customer Saved!", id: result.insertId });
    });
});

// --- 2. PRODUCTS TABLE (Add New) ---
app.post('/add-product', (req, res) => {
    const { name, qty, price } = req.body;
    const total = qty * price;
    const sql = "INSERT INTO products (productname, product_quantity, unit_price, total_price) VALUES (?, ?, ?, ?)";
    
    db.query(sql, [name, qty, price, total], (err, result) => {
        if (err) return res.status(500).send(err);
        res.send({ message: "Product Saved!" });
    });
});

// --- 3. ORDERS TABLE (Add New) ---
app.post('/add-order', (req, res) => {
    const { order_num, order_date } = req.body;
    const sql = "INSERT INTO orders (order_number, order_date) VALUES (?, ?)";
    
    db.query(sql, [order_num, order_date], (err, result) => {
        if (err) return res.status(500).send(err);
        res.send({ message: "Order Saved!" });
    });
});

// --- 4. USERS TABLE (Check Login) ---
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const sql = "SELECT * FROM users WHERE username = ? AND password = ?";
    
    db.query(sql, [username, password], (err, results) => {
        if (err) return res.status(500).send(err);
        if (results.length > 0) {
            res.send({ success: true, user: results[0] });
        } else {
            res.send({ success: false, message: "Invalid Login" });
        }
    });
});

// --- GET ALL DATA (To show in your tables) ---
app.get('/get-customers', (req, res) => {
    db.query("SELECT * FROM customer", (err, results) => {
        if (err) return res.status(500).send(err);
        res.send(results);
    });
});

app.listen(port, () => {
    console.log(`Server is listening on port ${port}`);
});
