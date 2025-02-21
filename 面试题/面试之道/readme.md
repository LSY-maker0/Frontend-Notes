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