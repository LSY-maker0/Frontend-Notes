import debounce from "./debounce.js";
import longpress from "./longpress.js";

const directive = {
  debounce,
  longpress
}

export default {
  install(app) {     // app === vue 实例
    // 注册指令
    Object.keys(directive).forEach(key => {  // 找出 key
      app.directive(key, directive[key])   // 注册  两个参数 (名字，指令代码)
    })
  }
}