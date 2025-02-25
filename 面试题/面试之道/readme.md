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
 - 默认绑定：函数被独立调用， this指向window
 - 隐式绑定：函数被某个对象调用
 - 隐式丢失：当函数被一连串的对象调用，函数指向最近的那个对象
 - 显示绑定： call apply bind 
   - call apply bind 区别：
      call，bind接收参数是零散的
      apply 接收参数是数组
      bind 会返回一个新的函数 新函数也可以接收参数

# 原型   
  1. 显示原型   prototype
  2. 隐式原型   __proto__ :提供一些公共方法

  - 原型的作用
     让所有的实例对象都有一个公有的属性和方法

  - 原型链
     因为对象都有自己的__proto__，v8 在查找属性的方法的时候，会先去对象的显示属性中查找，找不到就会去对象的__proto__中查找，
     还找不到就会顺着__proto__一直往上查找，知道找到null为止。这种查找的关系的链条就叫做原型链。

  Object.create(null)   {}.__proto__ === obj   // 创建了一个没有原型的对象

# var let const 区别
  1. var 没有块级作用域   let,const + {} 有块级作用域
  2. var 会声明提升   let const 不会
  3. var 可以重复声明  let const 不能重复声明
  4. const 声明的变量一定要给值，且不能修改
  5. var 声明的全局变量会默认挂载到 window上，let const 不会

  - 暂时性死区：
    当使用 let 或 const 声明变量形成了块级作用域时，在变量声明前访问该变量会报错，即使块级作用域外也声明了相同的变量，也无法访问，这就是暂时性死区。


  - new 的实现
    1. 创建一个新对象
    2. 新对象的__proto__指向构造函数的prototype
    3. 构造函数的this指向新对象
    4. 执行构造函数的内部代码
    5. 当构造函数中有return 且是一个引用类型时，new 会返回构造函数的执行结果，否则才返回该对象

# 继承
  - 让子类能够继承父类的方法
  1. 原型链继承：子类无法给父类传参
  2. 借用构造函数继承：无法继承父类的原型
  3. 组合继承：父类构造函数执行了两次    

  4. 原型式继承：    
  5. 寄生组合继承      Child.prototype = Object.create(Parent.prototype)
  Child.prototype.constructor = Child
  6. class   extends + super

# proxy
 - es6 新增的一个特性，用来代理对象，代理对象上的读取，设置，函数调用等13种行为。
 vue3 主要依靠proxy实现响应式。

 Reflect  新版本 Object
代码执行以及处理错误更加优雅，不会导致崩掉

# map，filter，reduce，forEach
map：遍历数组，将数组中的每一项都执行一次回调函数，返回一个新的数组
filter：遍历数组，将数组中满足条件的那些项保留到新数组，并返回新数组
reduce：接收两个参数，第一个回调，第二个是回调中的第一个参数，遍历数组，将每次返回的值作为下一次回调的第一个参数

forEach：无法使用传统的控制语句（break，return）来终止循环


# 异步
 - js 默认是单线程的

 - 进程：多个程序同时执行的过程
 - 线程：一个程序的执行过程（一个任务的最小单元）

 1. 回调函数：回调地狱，代码可读性差，维护困难
 2. promise

  - then 方法的返回值是一个新的 promise，状态为 pending，then 的 pending 状态会根据上一个 promise 的状态的修改而修改 