// 所有路由生效
const { recipeRouter } = require('./recipe.js')

const router = (app) => {
  app.use(
    recipeRouter.routes(),     // 路由中的回条都会被触发
    recipeRouter.allowedMethods()
  )
}

module.exports = router