const mysql = require('mysql2/promise');
const dataBase = require('../config/index.js');

// 创建连接池
const pool = mysql.createPool({
  host: dataBase.HOST,
  user: dataBase.USERNAME,
  password: dataBase.PASSWORD,
  database: dataBase.DATABASE,
  port: dataBase.PORT
})

// 封装mysql的连接
const allServices = {
  async query(sql, values) {
    try {
      const conn = await pool.getConnection();   // 等待连接池连接
      const [rows, fields] = await conn.query(sql, values);   // 执行sql语句
      pool.releaseConnection(conn);
      return Promise.resolve(rows)
    } catch (error) {
      return Promise.reject(error)
    }
  }
}

// 获取全部菜谱
const getAllCooks = () => {
  let _sql = `select * from cooks`
  return allServices.query(_sql)
}

module.exports = {
  getAllCooks
}