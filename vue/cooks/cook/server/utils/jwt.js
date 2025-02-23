var jwt = require('jsonwebtoken');

function sign(option) {
  return jwt.sign(option, 'abc', {
    expiresIn: 86400  // 24h过期
  });
}

function verify() {
  return async (ctx, next) => {
    let token = ctx.query.token || ctx.request.headers.authorization
    console.log(token);

    if (token) {
      // 校验
      try {
        console.log(token);

        const decoded = jwt.verify(token, 'abc')
        if (decoded.username) {    // 合法的 token
          // console.log(decoded.username);  // 用户的账号
          ctx.username = decoded.username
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
  verify
}