const Koa = require('koa')
const app = new Koa()
const router = require('./router/index.js')

// 提供前端可以访问的接口
router(app)

app.listen(3000, () => {
  console.log('Server is running at 3000')
})