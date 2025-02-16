// 所有路由生效
const { cookRouter } = require('./cook.js')

const useRouters = (app) => {
  app.use(
    cookRouter.routes(),
    cookRouter.allowedMethods()
  )
}

module.exports = useRouters