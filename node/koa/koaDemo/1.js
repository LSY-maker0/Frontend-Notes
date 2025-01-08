const Koa = require('koa')
const fs = require('fs')

const app = new Koa()

const main = (ctx) => {
  // console.log(ctx.url);
  // ctx.body = 'hello world'

  // ctx.response.type = 'html'
  // ctx.body = '<h2>Hello world</h2>'

  if (ctx.url === '/home') {
    ctx.response.type = 'html'
    // ctx.body = fs.readFileSync('./koaDemo/assets/template.html')    // 读取文件

    ctx.body = fs.createReadStream('./koaDemo/assets/template.html')    // 十六进制
  }
}


app.use(main)


app.listen(3000, () => {
  console.log('服务器启动成功');

})