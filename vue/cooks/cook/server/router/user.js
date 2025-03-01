// 定义跟用户相关的路由
const Router = require('koa-router');
const router = new Router();
const { userLogin, userRegister } = require('../controllers/index.js'); // 引入 userLogin 
const { sign } = require('../utils/jwt.js');

router.prefix('/user')


// 登录接口
router.post('/login', async (ctx, next) => {
  const { username, password } = ctx.request.body
  const res = await userLogin(username, password)

  const data = {
    username: res[0].username,
    nickname: res[0].nickname,
    id: res[0].userId,
    avatar: res[0].avatar,
  }

  const token = sign({
    id: res[0].id,
    username: res[0].username
  })

  try {
    if (res.length > 0) {
      ctx.body = {
        code: 200,
        data: data,
        token: token,
        message: '登录成功'
      }
    } else {
      ctx.body = {
        code: 200,
        data: [],
        message: '用户名或密码错误'
      }
    }
  } catch {
    ctx.body = {
      code: 500,
      data: error,
      message: '服务器异常'
    }
  }
})

router.post('/userRegister', async (ctx, next) => {
  const { username, password } = ctx.request.body
  console.log(username, password);
  const res = await userRegister(username, password)
  // console.log(res);

  try {
    if (res.note === 1) {
      ctx.body = {
        code: 200,
        note: res.note,
        message: '用户名已存在'
      }
    } else {
      ctx.body = {
        code: 200,
        note: 2,
        message: '注册成功'
      }
    }
  } catch {
    ctx.body = {
      code: 500,
      message: '服务器异常'
    }
  }

})

module.exports = {
  userRouter: router
};