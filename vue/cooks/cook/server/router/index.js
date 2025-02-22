// 所有路由生效
const { cookRouter } = require('./cook.js')
const { userRouter } = require('./user.js')

const routerArr = [cookRouter, userRouter]

const useRouters = (app) => {
  routerArr.forEach(router => {
    app.use(
      router.routes(),
      router.allowedMethods()
    )
  })
}

module.exports = useRouters