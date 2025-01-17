import axios from "./axios.js"

// 获取最新文章
export const getNewsArticleList = async () => {
  return await axios.get('/article/getNewsArticleList')
}