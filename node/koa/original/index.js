const http = require('http')

// req请求体，
http.createServer((req, res) => {  //req（请求对象）和res（响应对象）
  // console.log(req.headers)
  // res.end('后端返回数据 hello world')
  if (req.url === '/home') {
    // 做数据库的连接
    // 执行 sql 语句
    res.end('首页的数据')
  }

}).listen(3000, () => {
  console.log('server is running');
})