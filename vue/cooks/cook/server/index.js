const Koa = require('koa')
const app = new Koa()
const useRouters = require('./router/index.js')
const cors = require('@koa/cors');
const { bodyParser } = require("@koa/bodyparser");

app.use(cors()); // 引入cors中间件，解决跨域问题
app.use(bodyParser());

useRouters(app)

// app.use((ctx, nextTick) => {
//   if (ctx.url === '/home') {   // 用路由的方式
//     // 连接数据库
//     // 查数据库
//     // 返回数据
//     ctx.body = "返回数据"
//   }
// })

// 提供前端可以访问的接口


app.listen(3000, () => {
  console.log('Server is running at http://localhost:3000')
})