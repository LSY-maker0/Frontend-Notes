// 数据库的配置，
// node想要连接mysql数据库，
// 需要知道数据库的账号，密码 和数据库的名字，还有数据库的端口号

// node 连接数据库
const dataBase = {
  DATABASE: 'cook',
  USERNAME: 'root',
  PASSWORD: '123456',
  PORT: '3306',
  HOST: 'localhost'
}

module.exports = dataBase;