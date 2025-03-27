// 水仙花数 153 = 1*3 + 5*3 + 3*3

// const isTrue = (num) => {
//   const n = num.toString().length
//   const str = num.toString()
//   let sum = 0
//   for (let i = 0; i < n; i++) {
//     sum += str[i] ** n
//   }

//   return sum === num
// }

// console.log(isTrue(153));


const getNum = (n) => {
  let min = 10 ** (n - 1), max = 10 ** n - 1
  if (n === 0) {
    min = 0
  }

}