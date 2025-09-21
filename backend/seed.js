const db = require('./db');


async function seed() {
const conn = await db.getConnection();


// Customers
await conn.query(`INSERT INTO customers (name, region, type) VALUES
('John Doe','North','Individual'),
('Jane Smith','South','Business'),
('Alice Brown','East','Individual')`);


// Products
await conn.query(`INSERT INTO products (name, category, price) VALUES
('Laptop','Electronics',1200),
('Phone','Electronics',800),
('Desk','Furniture',200)`);


// Sales
await conn.query(`INSERT INTO sales (customer_id, product_id, quantity, total_revenue, report_date) VALUES
(1,1,1,1200,'2024-01-15'),
(2,2,2,1600,'2024-02-20'),
(3,3,1,200,'2024-03-05')`);


console.log('Database seeded successfully!');
conn.release();
process.exit();
}


seed();