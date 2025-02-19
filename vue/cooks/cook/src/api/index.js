import axios from './axios.js'


// 获取食谱
export const getAllCooks = async () => {
  return await axios.get('/cook/getAllCooks')
}