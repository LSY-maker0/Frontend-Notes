(function (doc) {
  let docEl = doc.documentElement   // 获取 html 标签

  doc.addEventListener('DOMContentLoaded', () => {
    // 设置根元素的font-size
    let width = docEl.clientWidth;
    docEl.style.fontSize = (width / 375) * 10 + 'px'   // 750px 等于 20vw，根据设计��的����来设置根元素的 font-size
  })
})(document)   // 限制变量作用域