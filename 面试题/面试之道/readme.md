# 类型
- 原始类型 number string boolean null undefined symbol bigint
- 引用类型 object function array Date Map Set RegExp

1.toString()

0.111111111 + 0.2 = 

'7654321425367586545423' +  '0000000065431098765432'

# typeof vs instanceof   

# Object.prototype.toString.call(1)  // [object Number] ?

1. 对象上的 toString()   返回 '[object x类型]'格式的字符串
2. 数组上的 toString()   返回 数组元素以逗号拼接的字符串
3. 其他类型的 toString()  返回 字符串字面量


# 类型转换
- 显示转换   Number('1')
- 隐式转换   + - * / ==  !=  !  > < >= <=  if while 

1. 原始类型 -》 原始类型
2. 引用类型 -》 原始类型   
  1. 转字符串 :  X + ''
  2. 转数字
  3. 转布尔值: if while  !

- {} ==> 数字      ||     {} ==> 字符串    ToString({})
  1. ToNumber({})  // ToNumber只能处理原始类型
  2. 当ToNumber遇到引用类型内部执行 ToPrimitive({}， number)  

- ToPrimitive({}， number)  
 1. 先调用valueOf()  如果返回原始类型  则结束
 2. 调用toString()  如果返回原始类型  则结束
 3. 抛出错误

- ToPrimitive({}， string) 
 1. 先调用toString()  如果返回原始类型  则结束
 2. 调用valueOf()  如果返回原始类型  则结束
 3. 抛出错误


# this
 - 默认绑定：函数被独立调用, this指向window
 - 隐式绑定：函数被某个对象调用, this指向该对象
 - 隐士丢失：函数被一连串的对象调用，this指向最进调用的对象
 - 显示绑定：call apply bind 
   - call apply bind 区别：
      call， bind 接受参数是零散的
      apply 接受参数是数组
      bind 会返回一个新的函数 新函数也可以接受参数
          1. 当新的函数被 new 调用时，返回的是 调用 bind的那个函数的实例对象


# == vs ===
 1. == 会进行隐式转换
 2. === 不会进行隐式转换

# 闭包
根据词法作用域的规则，内部函数总是可以访问其外部函数中的变量的。
在函数执行完毕后，它的执行上下文对象要被销毁

当函数 A 内部声明了一个函数 B，函数 B 被拿到 A 的外部调用，为了同时满足以上两个规则，函数 A 的执行上下文被销毁后会遗留下来一个对象空间，
用来存放函数 B 有权访问的所有变量，这个对象空间被称为闭包。


# 拷贝
  - 浅拷贝：拷贝得到的新对象会受原对象的影响
    - 1. Object.assign()
    - 2. Object.create()
    - 3. 展开运算符 ...
    - 4. slice,concat

  - 深拷贝：拷贝得到的新对象不会受原对象的影响
    1. JSON.parse(JSON.stringify(obj))
    2. 递归拷贝
    3. structuredClone()
    4. new MessageChannel()


# 原型
  1. 显示原型  prototype
  2. 隐式原型  __proto__

  - 原型的作用：
    让所有的实例对象都有一个公有的属性和方法

  - 原型链：
    因为对象都有自己的__proto__,v8在查找属性和方法时，会先去对象的显示属性中查找，找不到就会去对象的__proto__中查找，还找不到就会顺着__proto__一直往上查找，直到找到null为止。这种查找的关系链条就叫做原型链。

    Object.create(obj)  {}.__proto__ === obj

    Object.create(null)   // 创建一个没有原型的对象
    

  - new的实现：
   1. 创建一个新对象
   2. 新对象的__proto__指向构造函数的prototype
   3. 构造函数内部的this指向新对象
   4. 执行构造函数内部的代码
   5. 当构造函数中有返回值且返回值的类型是引用类型时，new 会返回构造函数的执行结果， 否则才返回新对象

# var let const 区别
  1. var 没有块级作用域  let const + {} 有块级作用域
  2. var 会声明提升  let const 不会声明提升
  3. var 可以重复声明  let const 不能重复声明
  4. const 声明的变量不能重新赋值， 也不能声明一个不赋值的变量
  5. var 声明的全局变量会挂载到window上， let const 不会

  - 暂时性死区：
    当使用 let 或 const 声明变量形成了块级作用域时，在变量声明前访问该变量会报错，即使块级作用域外也声明了相同的变量，也无法访问，这就是暂时性死区。


# 继承
  - 让子类能访问到父类的属性和方法
  1. 原型链继承: 子类无法给父类传参
  2. 借用构造函数继承: 无法继承父类的原型
  3. 组合继承：父类构造函数执行了两次

  4. 原型式继承： 
  5. 寄生组合继承：

  6. class继承:  extends + super()


# proxy
 - es6 新增的一个特性, 用来代理对象，代理对象上的读取、设置、函数调用等13种行为。vue3 主要依靠proxy实现响应式。

# reflect
 - 新版本的 Object， 将来会打造在Object上面的方法加到reflect上面去
 - 相比于传统的 Object 错误的处理机制更加优雅


# map, filter, reduce, forEach
map: 遍历数组，将数组中的每一项都执行一次回调函数，返回一个新的数组
filter: 遍历数组，将数组中满足条件的那些项保留到新数组，并返回新数组
reduce: 接受两个参数，第一个是回调，第二个是回调中的第一个参数，遍历数组，将每次返回的值作为下一次回调的第一个参数

forEach: 无法使用传统的控制语句（break， return）来终止循环

# es6 新增的方法 
let const 变量，数组，对象解构赋值，对于常见的字符串，数字，数组，函数，对象新增加了一些方法，Symbol，Set和Map数据结构，
Proxy，Reflect，Promise对象，Iterator迭代器，for...of ，Generator，async/await，class


# 异步
 - js 默认是单线程的

 - 进程：多个程序同时执行的过程
 - 线程：一个程序的执行过程（一个任务的最小单元）


 1. 回调函数： 回调地狱，代码可读性差，维护困难
 2. promise

   - then 方法的返回值是一个新的 promise，状态为 pending，then 的 pending 状态会根据上一个 promise 状态的修改而修改。

 3. generator:函数内部使用 yield 关键字，函数会返回一个迭代器对象，每次调用 next 方法会返回一个对象，对象中有value和done属性，value是yield后面的值，done是一个布尔值，当done为true时，迭代器已经遍历完毕。

 4. async/await

 - then 的原理：
   1. 接收两个参数，第一个是成功的回调，第二个是失败的回调
   2. 返回一个新的promise
   3. 当then执行到的时刻，then前面的promise状态已经变更为fulfilled或rejected，then中的回调函数由then自己执行
   4. 当then执行到的时刻，then前面的状态变为pending，then中的回调函数会先被存放，等待promise状态变更为fulfilled或rejected时再由resolve或reject函数执行

# Event Loop
  - 线程之间可以同时工作，除了 js 线程和 渲染线程，因为 js 可以修改 dom，可能会出现渲染冲突

  - 同步代码
  - 异步代码
    - 宏任务队列：script，setTimeout，setInterval，setImmediate，requestAnimationFrame, I/O, UI rendering
    - 微任务队列：promise.then, MutationObserver, process, nextTick
  
  1. 执行同步代码 （也叫宏任务）
  2. 执行微任务队列中的任务
  3. 有必要的话，执行渲染
  4. 执行宏任务队列当中的任务

  以上四步循环执行
  
  - async/await
   - async 函数返回的是一个 promise
   - await 后面接的代码作为同步代码立即执行
   - await 会将后续代码挤入微任务当中
   - await 后面接的 promise 状态无法变更为 fulfilled 或 rejected 的话，会发生阻塞（死锁），代码的执行会一直停留在该 await上，
      出现这种情况时，await 会让出主线程，让主线程去执行其它可行的任务
      
