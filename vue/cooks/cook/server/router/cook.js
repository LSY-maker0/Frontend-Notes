// 定义跟菜谱相关的路由
const Router = require('koa-router');

// 创建一个新的 Router实例
const router = new Router();

router.prefix('/cook')

router.get('/getAllCooks', async (ctx, nextTick) => {
  ctx.body = "jdoiashdoiasho"
})

module.exports = {
  cookRouter: router
};