export default (el, binding) => {      // 同时在 mounted 和 updated 中执行
  // el：该指令绑定在哪个元素上  
  // binding：指令的相关信息，包含该指令绑定的值
  console.log(el, binding);
}