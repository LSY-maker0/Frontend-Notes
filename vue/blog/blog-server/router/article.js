// 定义跟文章相关的接口
const Router = require('koa-router')
const router = new Router()
const { getNewsArticleList } = require('../controllers/index.js');
// 路由前缀
router.prefix('/article')

// 获取最新文章列表
router.get('/getNewsArticleList', async (ctx, next) => {
  const res = await getNewsArticleList()
  console.log(res);

  ctx.body = "最新文章数据"
})


module.exports = {
  articleRouter: router
}