const db = require('../db');


const Customer = {
async getAll() {
const [rows] = await db.query('SELECT * FROM customers');
return rows;
}
};


module.exports = Customer;

