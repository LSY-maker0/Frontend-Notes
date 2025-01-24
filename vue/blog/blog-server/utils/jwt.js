var jwt = require('jsonwebtoken');

function sign(option) {
  return jwt.sign(option, 'lsy', {
    expiresIn: 86400 // 24小时过期
  });
}

function verify() {
  return async (ctx, next) => {
    let token = ctx.request.headers.authorization
    if (token) {
      // 校验
      try {
        const decoded = jwt.verify(token, 'lsy')
        if (decoded.id) {    // 合法的 token
          // console.log(decoded.id);  // 用户的账号 id
          ctx.user_id = decoded.id
          await next()
        }
      } catch (error) {
        ctx.body = {
          code: 401,
          data: null,
          msg: 'token 过期'
        }
      }
    } else {
      ctx.body = {
        code: 401,
        data: null,
        msg: 'token 不存在'
      }
    }
  }
}

module.exports = {
  sign,
  verify,
}