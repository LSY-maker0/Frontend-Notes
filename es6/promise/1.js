let a = 1
console.log(a, '第二行');

setTimeout(() => {
  a = 2
  console.log(a, '第六行');

}, 1000)

console.log(a, '第十行');
