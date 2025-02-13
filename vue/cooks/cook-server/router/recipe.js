// 定义跟菜谱相关的路由
const Router = require('koa-router')
const router = new Router()

router.get('/getRecipe', async (ctx, next) => {
  ctx.body = '红烧肉'
})

module.exports = {
  recipeRouter: router
}