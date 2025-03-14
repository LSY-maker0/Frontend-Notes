# 页面渲染优化
 1. html 不要嵌套过深 （减轻回流的压力）
 2. css 尽量使用精确的选择器 （减少回流的压力）
 3. 代码压缩 （减轻请求的压力）
 4. js 角度（js引擎线程和浏览器的渲染线程不会同时工作）  在script标签里面放 （async 异步加载 + 直接执行） 和 （defer 异步加载 + 延迟执行） 关键字
 5. 图片（懒加载，预加载，骨架屏，压缩，精灵图）
 6. 缓存


读取代码，生成虚拟dom树，给浏览器渲染
# 谈谈你对 vue 的理解
 1. 渐进式的单页应用框架 （根据项目的需求逐渐引入功能  use install 函数）
 2. MVVM 数据驱动页面更新 （model views views-model）
 3. 组件化 （可复用，方便调试）
 4. 指令
 5. 虚拟dom （跨端开发，减少dom操作）
 6. 生态完善

# 谈谈你对spa的理解
 1. 整个项目只有一个页面
 2. 页面中的内容是动态的，以组件的形式展示，靠路由来映射匹配组件

 优点：
 1. 组件化开发，易于维护
 2. 页面切换快，体验好
 3. 前后端分离，提升开发效率

 缺点：
 1. 首屏加载时间长
 2. 不利于SEO

 - ssr
  vue ssr 原理 （vue里面实现服务端的渲染）
   1. 创建 node 服务
   2. 读取 vue 组件
   3. 借助 vue 自带编译器函数编译 vue 组件，得到 AST
   4. 借助 vue 自带渲染器函数渲染 AST 得到 html
   5. 拼接 html 模板
   6. 发送响应

  服务端渲染原理：vue项目里面再启动一个node服务，读取需要第一个被展示出来的组件，
  将该组件由vue自带的编译器和渲染器，处理成代码块，最后拼接到一个html模板当中，响应给浏览器。

组合式api（需要自己手动引入，按需引入） 和 选项式api（所有api默认都在组件引入） 

# 说说你对 vue 生命周期的理解
生命周期：vue 组件从创建到销毁的过程，其中官方提供了一系列的钩子函数

 1. setup = beforeCreate + created
 2. onBeforeMount = beforeMount
 3. onMounted = mounted
 4. onBeforeUpdated = beforeUpdated
 5. onUpdated = updated
 6. onBeforeUnmount = beforeUnmount
 7. onUnmounted = unmounted
 8. onActived()   命中缓存会调用
 9. onDeactivated()  

 10. 捕获子组件错误时触发 onErrorCaptured  
 11. 收集依赖时触发 onRenderTracked
 12. 触发依赖时触发 onRenderTriggered  响应式值变更，调试用的

 当被keep-alive标签包裹后，里面的内容就被缓存，没有执行卸载操作


# 说说你对双向绑定的理解
 - 是什么？
  v-model 修改数据，页面会同步更新，页面内容修改，数据也会同步更新

 - 原理：Model  View  ViewModel
 - ViewModel 
   1. Observer  监听器  事件代理
   2. Compiler  解析器  解析指令

 - 双向绑定的原理：
   1. 变量被处理成响应式的过程中会为变量做依赖收集，当变量的值变更时触发setter，并执行依赖，导致视图更新。
   2. 视图更新相当于用户触发了input事件，修改响应式变量进而又导致setter触发


 provide,inject 在app.vue类似仓库 

# vue 组件通讯
 1. 父子组件通信  
  - 父组件用 v-bind : 传递给子组件，子组件用 defineProps 接收数据。
  - 父组件 provide 数据，子组件 inject 注入 （全部子组件都能接收到）

 2. 子父组件通讯
  - 子组件用 defineEmits 定义事件并发布，父组件用 v-on 订阅事件
  - 子组件通过 defineExpose 暴露数据，父组件通过 ref 引用子组件中的数据
  - 父组件通过 v-model 绑定数据给子组件，子组件通过 defineProps接收，然后定义 'update:xxx' 事件，
  并直接修改父组件给过来的数据，但是一定要发布 'update:xxx' 事件
 
 3. 兄弟组件通讯
  - 在外部的 js 文件中定义响应式变量，同时引入到两个组件中，因为是响应式的，
  所以两个组件都可以修改这个变量，从而实现通讯
  - pinia

# v-if 和 v-show 的区别
 1. v-if 是动态的向 DOM 树内添加或删除 DOM 元素，v-show 是通过 CSS 控制元素的 display 属性
 2. v-if 控制的组件会触发生命周期，而 v-show 不会
 3. v-if 有更高的切换开销  v-show 会导致两次回流

# v-if 可以和 v-for 一起使用吗？
 - vue3中，可以       v-if 的优先级比 v-for 高

 - vue2中，不可以     v-for 的优先级比 v-if 高

# SPA 首屏加载优化
 - 首屏加载慢
  1. 单页应用需要把所有的页面代码都执行完毕，首屏才加载
  2. 加载 js 脚本
  3. 网络延时

 - 解决方案
  1. 路由懒加载    来到该路径再加载  
  2. ssr 服务端渲染
  3. 骨架屏
  4. UI 框架按需加载

# data 为什么是一个函数，不能是一个对象？
vue2 选项式  vue3 组合式

如果 data 是一个对象，那么当该组件被多处使用时，会导致数据共享，会出现数据污染的问题，
所以 data 必须是一个函数，返回一个对象，每个组件实例都有自己的 data 对象

# 说说你对 vue 中 nextTick 的理解 
 - nextTick 是一个异步函数，它的作用是在 DOM 更新完成之后执行 延迟回调

 - 应用场景
  1. 当我们修改了变量之后，需要获取 DOM 的信息，但是 DOM 还没有更新，所以我们需要使用 nextTick 来获取 DOM 的信息
   
 - 原理
  1. 在拥有 MutationObserver 的浏览器中，使用 MutationObserver 来监听 DOM 的变化，触发回调函数
  2. 在不支持 MutationObserver 的环境中，使用 setTimeout 来模拟 MutationObserver， 当 DOM 变化时， 触发回调函数

# 说说你对 slot 的理解
 - slot 是组件中的一个占位符，用于接收该组件标签中的内容

 1. 匿名 slot
 2. 具名 slot
 3. 作用域 slot
 4. 条件 slot

 - 应用场景
  1. layout 布局组件

# 为什么要使用 key？  index 做 key 有什么问题？ 
 - key 大大提高了 diff 的效率，减少了不必要的渲染
 - index 做 key 等同于没有 key，会导致性能问题

# 什么是虚拟 DOM？
用 js 对象作为树，使用对象的属性来描述节点的状态，用这个对象来描述真实的 DOM 树，这个对象就是虚拟 DOM。
最少包含 tag，props，children 三个属性。

- 减少了真实 DOM 的操作带来页面渲染的性能开销  传给了 v8 引擎
- 抽象了原本的渲染过程，实现了跨平台开发的能力

# 说说 diff 算法
 - 是一种对象的比较算法，效率很高，在拥有虚拟 DOM 的框架中被使用

 - 


