// 定义跟文章相关的接口
const Router = require('koa-router')
const router = new Router()
const { getNewsArticleList, getAllArticleCategory, getAllArticleList, getAllArticleCount, oneArticleTags, getArticleDetailById, addLike } = require('../controllers/index.js');
const { verify } = require('../utils/jwt.js')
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
  // console.log(ctx.query);
  const { page, size } = ctx.query
  try {
    const res = await getAllArticleList({ page, size })   // 查询所有文章
    const total = await getAllArticleCount()    // 查询文章总数量
    const tags = await oneArticleTags('2')   // 查询每一篇文章标签
    // console.log(tags);

    res.forEach(item => {
      tags.forEach(tag => {
        if (item.id === tag.article_id) {
          item.tag_names = tag.tag_names
        }
      })
    });


    // console.log(total);
    // console.log(res);

    if (res.length) {
      ctx.body = {
        code: 200,
        data: res,
        totalPage: Math.ceil(total[0].count / size),
        msg: '查询成功'
      }
    } else {
      ctx.body = {
        code: 200,
        data: [],
        totalPage: 0,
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


// 根据 id 查询文章
router.get('/getArticleDetailById', async (ctx, next) => {
  const { id } = ctx.query
  try {
    const res = await getArticleDetailById(id)
    // console.log(res);

    if (res.length) {
      ctx.body = {
        code: 200,
        data: res[0],
        msg: '查询成功'
      }
    } else {
      ctx.body = {
        code: 200,
        data: {},
        msg: '文章不存在'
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


// 文章点赞 （校验 token）
router.get('/addLike', verify(), async (ctx, next) => {
  // 文章id，用户id
  const { article_id } = ctx.query
  const { user_id } = ctx.user_id
  try {
    const res = await addLike(article_id, user_id)
    console.log(res);

  } catch (error) {

  }
})

module.exports = {
  articleRouter: router
}