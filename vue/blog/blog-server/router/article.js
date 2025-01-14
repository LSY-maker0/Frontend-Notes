// 定义跟文章相关的接口
const Router = require('koa-router')
const router = new Router()
// 路由前缀
router.prefix('/article')

// 获取最新文章列表
router.get('/getNewsArticleList', async (ctx, next) => {
  ctx.body = "最新文章数据"
})


module.exports = {
  articleRouter: router
}