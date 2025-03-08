var jwt = require('jsonwebtoken');

function sign(option) {
  return jwt.sign(option, 'abc', {
    expiresIn: 86400000  // 24h过期
  });
}

function verify() {
  return async (ctx, next) => {
    let token = ctx.request.headers.authorization

    if (token) {
      // 校验
      try {
        const decoded = jwt.verify(token, 'abc')

        if (decoded.username) {    // 合法的 token
          ctx.username = decoded.username
          await next()
        }

      } catch (error) {
        console.log(error);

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
  verify
}