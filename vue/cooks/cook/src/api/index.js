import axios from './axios.js'


// 获取食谱
export const getAllCooks = async (id) => {
  return await axios.get('/cook/getAllCooks', {
    params: { id }
  })
}

// 登录接口
export const userLogin = async (params) => {
  return await axios.post('/user/login', params)
}

// 注册接口

export const userRegister = async (params) => {
  return await axios.post('/user/userRegister', params)
}



// 根据菜名生成步骤
export const generateStep = async (cookName) => {
  return await axios.get('/cook/generateStep', {
    params: { cookName }
  })
}

// 添加生成的菜谱
export const addCook = async (params) => {
  return await axios.post('/cook/addCook', params)
}


// 根据id获取一道菜
export const getCookById = async (id) => {
  return await axios.get('/cook/getCookById', {
    params: { id }
  })
}

// 获取每日推荐
export const getRecommend = async () => {
  return await axios.get('/cook/getRecommend')
}

// 根据id删除一道菜名
export const deleteCookById = async (id) => {
  return await axios.get('/cook/deleteCookById', {
    params: { id }
  })
}

export const generateImg = async (msg, size) => {
  return await axios.get('/cook/generateImg', {
    params: { msg, size }
  })
}



