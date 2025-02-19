export function isLogin() {
  // 判断token是否存在localStorage或session.Storage
  if (localStorage.getItem('token') || sessionStorage.getItem('token')) {
    return true
  } else {
    return false
  }
}