// 导入模块
const mysql = require('mysql2/promise');
const dataBase = require('../config/index.js');
const article = require('../router/article.js');

// 创建连接池
const pool = mysql.createPool({
  host: dataBase.HOST,
  user: dataBase.USERNAME,
  password: dataBase.PASSWORD,
  database: dataBase.DATABASE,
  port: dataBase.PORT
})

// mysql的连接
const allServices = {
  // 自己定义一个函数
  async query(sql, values) {
    try {
      const conn = await pool.getConnection();   // 等待连接池连接
      const [rows, fields] = await conn.query(sql, values);  // 执行sql语句
      pool.releaseConnection(conn); // 释放连接
      return Promise.resolve(rows);
    } catch (error) {
      return Promise.reject(error)
    }
  }
}

// 获取最新文章列表
const getNewsArticleList = () => {
  let _sql = 'SELECT * FROM article ORDER BY create_time DESC LIMIT 4;'
  return allServices.query(_sql)
}

// 获取文章分类
const getAllArticleCategory = () => {
  let _sql = `SELECT 
             t.id,
             t.name,
             COUNT(at.article_id) AS article_count
          FROM 
             tags t
          LEFT JOIN 
             article_tags at ON t.id = at.tag_id
          GROUP BY 
             t.id,
             t.name
          ORDER BY 
             article_count DESC;`
  return allServices.query(_sql)
}


// 获取所有文章
const getAllArticleList = ({ page, size }) => {
  let _sql = `SELECT * FROM article ORDER BY create_time DESC, id DESC LIMIT ${size} OFFSET ${(page - 1) * size};`
  return allServices.query(_sql)
}

// 文章总数量
const getAllArticleCount = () => {
  let _sql = 'SELECT COUNT(*) AS count FROM article;'
  return allServices.query(_sql)
}

// 获取单个文章的标签
const oneArticleTags = () => {
  let _sql = `
              SELECT 
                a.id AS article_id,
                GROUP_CONCAT(t.name SEPARATOR ', ') AS tag_names
              FROM 
                  article a
              LEFT JOIN 
                  article_tags at ON a.id = at.article_id
              LEFT JOIN 
                  tags t ON at.tag_id = t.id
              GROUP BY 
                  a.id;`
  return allServices.query(_sql)
}


// 根据 id 获取文章
const getArticleDetailById = (id) => {
  let _sql = `SELECT * FROM article WHERE id=${id}`
  return allServices.query(_sql)
}


// 登录
const userLogin = (username, password) => {
  let _sql = `SELECT * FROM users WHERE username='${username}' AND password='${password}'`
  return allServices.query(_sql)
}


// 点赞

module.exports = {
  getNewsArticleList,
  getAllArticleCategory,
  getAllArticleList,
  getAllArticleCount,
  oneArticleTags,
  getArticleDetailById,
  userLogin
}