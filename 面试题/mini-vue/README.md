reactive深层代理  shallowReactive浅层代理，代理第一层

# ref 和 reactive的区别
reactiv是借助proxy代理的属性，使用proxy代理了对象上的各种行为，在读取属性的时候去做副作用函数的收集，track
在修改或删除属的时候去触发副作用函数的实现trigger，ref接收的参数是一个对象的话，则直接调用reactive，如果参数是一个引用类型的话，
就借助原生js上的gette和setter机制实现为值做副作用函数的收集以及触发副作用函数的效果。

reactive是用proxy代理对象上的属性，利用proxy里面的读取，修改，判断函数，在读取时做依赖收集，
然后在修改时触发，ref是接收的如果是对象用reactive机制，原始类型就用原生的get和set的机制

ref与reactive都是vue3中的响应式api，用于创建响应式数据。
1. ref 常用于基本数据类型，当接受的是一个对象时，内部会使用reactive机制来处理。reactive 常用于对象和数组
2. ref 使用原生的getter和setter机制，   reactive 使用es6上的proxy代理机制
3. ref需要.value   reactive不用

在JavaScript中，基本数据类型（如字符串、数字、布尔值）不是对象，没有属性和方法。为了使这些基本类型具有响应式特性，Vue通过ref将它们封装成一个包含value属性的对象。这样，就可以通过.value来访问和修改这些基本类型的值，同时保持响应式

