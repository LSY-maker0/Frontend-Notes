// 定义跟文章相关的接口
const Router = require('koa-router')
const router = new Router()
const { getNewsArticleList, getAllArticleCategory, getAllArticleList } = require('../controllers/index.js');
// 路由前缀
router.prefix('/article')

// 获取最新文章列表
router.get('/getNewsArticleList', async (ctx, next) => {
  try {
    const res = await getNewsArticleList()
    if (res.length) {   // 有数据
      ctx.body = {
        code: 200,
        data: res,
        msg: '查询成功'
      }
    } else {
      ctx.body = {
        code: 200,
        data: [],
        msg: '暂无数据'
      }
    }
  } catch (error) {
    ctx.body = {
      code: 500,
      data: error,
      msg: '服务器异常'
    }
  }
})

// 获取文章分类
router.get('/getAllArticleCategory', async (ctx, next) => {
  try {
    const res = await getAllArticleCategory()
    // console.log(res);
    if (res.length) {
      ctx.body = {
        code: 200,
        data: res,
        msg: '查询成功'
      }
    } else {
      ctx.body = {
        code: 200,
        data: [],
        msg: '暂无数据'
      }
    }
  } catch (error) {
    ctx.body = {
      code: 500,
      data: error,
      msg: '服务器异常'
    }
  }
})

// 获取所有文章列表
router.get('/getAllArticleList', async (ctx, next) => {
  console.log(ctx.query);
  const { page, size } = ctx.query
  try {
    const res = await getAllArticleList({ page, size })
    console.log(res);

  } catch (error) {

  }
})


module.exports = {
  articleRouter: router
}