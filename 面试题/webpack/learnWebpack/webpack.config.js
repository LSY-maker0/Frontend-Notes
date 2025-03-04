const path = require('path')
const HtmlWebpackPlugin = require('html-webpack-plugin')

module.exports = {
  mode: 'development',   // 开发模式
  entry: path.resolve(__dirname, './src/main.js'),  // 入口文件
  output: {    // 出口文件
    path: path.resolve(__dirname, 'dist'),
    filename: 'js/[name].js'
  },
  plugins: [
    new HtmlWebpackPlugin(),
  ]
}