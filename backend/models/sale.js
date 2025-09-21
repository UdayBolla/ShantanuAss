const db = require('../db');


const Sale = {
async getRevenue(startDate, endDate) {
const [rows] = await db.query(
'SELECT SUM(total_revenue) AS totalRevenue, AVG(total_revenue) AS avgOrderValue FROM sales WHERE report_date BETWEEN ? AND ?',
[startDate, endDate]
);
return rows[0];
}
};


module.exports = Sale;