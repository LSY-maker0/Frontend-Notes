export function isLogin() {
  return localStorage.getItem('token') ? true : false // 判断token是否存在localStorage中
}