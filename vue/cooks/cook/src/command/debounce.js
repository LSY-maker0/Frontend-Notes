// export default (el, binding) => {      // 同时在 mounted 和 updated 中执行
//   // el：该指令绑定在哪个元素上
//   // binding：指令的相关信息，包含该指令绑定的值
//   console.log(el, binding);
//   // 监听点击事件
// }


export default {
  mounted(el, binding) {

    console.log(el, binding);
    let timer = null;

    el.addEventListener('click', () => {
      if (timer) clearTimeout(timer)  // 如果还存在定时器，则清除它重新计时

      timer = setTimeout(() => {
        binding.value();      // 当计时器执行完后，再执行绑定的事件
        timer = null;
      }, 1000)
    })
  }
};



