const db = require('../db');


const Product = {
async getAll() {
const [rows] = await db.query('SELECT * FROM products');
return rows;
}
};


module.exports = Product;