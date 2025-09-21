const db = require('../db');


const AnalyticsReport = {
async getAll() {
const [rows] = await db.query('SELECT * FROM analytics_reports ORDER BY report_date DESC');
return rows;
},
async save(report) {
const { reportDate, totalRevenue, avgOrderValue } = report;
await db.query(
'INSERT INTO analytics_reports (report_date, totalRevenue, avgOrderValue) VALUES (?, ?, ?)',
[reportDate, totalRevenue, avgOrderValue]
);
}
};


module.exports = AnalyticsReport;