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
      note: 1,
      message: '该用户名已存在'
    }
  } else {
    // 用户名不存在，执行插入操作
    let insertSql = `INSERT INTO users (username, password) VALUES (?, ?)`;
    return await allServices.query(insertSql, [username, password]);
  }
};

// 根据用户id添加改道菜
const addCook = async (userId, data) => {
  // 构建SQL查询语句，用于检查是否存在具有相同 userId 和 steps.name 的记录
  const checkQuery = `
    SELECT * FROM cooks 
    WHERE userId = ? AND JSON_CONTAINS(steps, JSON_OBJECT('name', ?)) > 0;
  `;

  // 尝试查找具有相同 userId 和 steps.name 的记录
  const existingRecords = await allServices.query({
    sql: checkQuery,
    values: [userId, data.steps.find(step => step.name).name] // 假设 steps 是一个数组，且每个元素都有一个 'name' 属性
  });

  if (existingRecords.length > 0) {
    // 如果找到匹配的记录，返回已存在该菜名的信息
    return { note: 1, message: "已添加该食谱", cook: existingRecords[0] };
  } else {
    // 如果没有找到匹配的记录，按原计划插入新数据

    // 不需要对整个 data 进行序列化，只需要序列化特定字段
    const params = [
      userId,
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

    // 执行插入操作
    await allServices.query({
      sql: insertQuery,
      values: params
    });

    return { note: 2, message: "添加成功" };
  }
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
const deleteCook = async (id) => {
  let _sql = `DELETE FROM cooks WHERE id = '${id}';`
  return allServices.query(_sql)
}


module.exports = {
  getAllCooks,
  userLogin,
  addCook,
  getCookById,
  userRegister,
  deleteCook
}