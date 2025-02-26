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
const getAllCooks = (id) => {
  let _sql = `select * from cooks where userId = '${id}'`
  return allServices.query(_sql)
}

// 登录存在
const userLogin = (username, password) => {
  let _sql = `select * from users where username='${username}' and password='${password}';`
  return allServices.query(_sql)
}

// 注册
const userRegister = async (username, password) => {
  // 检查用户名是否存在的SQL查询
  let checkSql = `SELECT COUNT(*) AS count FROM users WHERE username = ?`;

  // 执行查询
  let result = await allServices.query(checkSql, [username]);

  // 检查查询结果
  if (result[0].count > 0) {
    // 用户名已存在
    return {
      code: 202,
      message: '该用户名已存在'
    }
  } else {
    // 用户名不存在，执行插入操作
    let insertSql = `INSERT INTO users (username, password) VALUES (?, ?)`;
    return await allServices.query(insertSql, [username, password]);
  }
};


// 添加一个菜谱
const addCook = async (username, data) => {
  // 不需要对整个 data 进行序列化，只需要序列化特定字段
  const params = [
    username,
    data.name,           // 直接从 data 对象中获取值
    data.time,
    data.image,
    JSON.stringify(data.material), // 序列化 material 字段
    JSON.stringify(data.flavor),   // 序列化 flavor 字段
    JSON.stringify(data.steps),    // 序列化 steps 字段
    data.difficulty,
    data.description,
    JSON.stringify(data.tips)      // 序列化 tips 字段
  ];

  // 构建SQL插入语句
  const insertQuery = `
    INSERT INTO cooks 
    (userId, name, time, image, material, flavor, steps, difficulty, description, tips) 
    VALUES 
    (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  // 假设 allServices.query 方法能够安全地执行预编译的SQL语句
  return await allServices.query({
    sql: insertQuery,
    values: params
  });
};

// 根据id获取单个菜
const getCookById = (id, username) => {
  let _sql = `SELECT c.*
        FROM cooks AS c
        JOIN users AS u ON c.userId = u.userId
        WHERE u.username = '${username}' AND c.id = '${id}';`
  return allServices.query(_sql)
}

// 根据id删除某个菜


module.exports = {
  getAllCooks,
  userLogin,
  addCook,
  getCookById,
  userRegister
}