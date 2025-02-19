// 定义跟菜谱相关的路由
const Router = require('koa-router');
// 创建一个新的 Router实例
const router = new Router();

const { getAllCooks } = require('../controllers/index.js');

router.prefix('/cook')

router.get('/getAllCooks', async (ctx, next) => {
  try {
    const res = await getAllCooks()
    // console.log(res);
    // console.log(JSON.stringify(res[0].steps[1].name));
    if (res.length) {
      ctx.body = {
        code: 200,
        data: res,
        message: '查询成功'
      }
    } else {
      ctx.body = {
        code: 200,
        data: [],
        message: '暂无数据'
      }
    }
  } catch (error) {
    ctx.body = {
      code: 500,
      data: error,
      message: '服务器异常'
    }
  }
})

module.exports = {
  cookRouter: router
};