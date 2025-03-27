// 将一个数反转

const foo = (num) => {
  let str = num.toString().split('').reverse().join('')
  return Number(str)
}

console.log(foo(100.05));
