let arr = [1, [2, [3, 4]]]  // [ 1, 2, 3, 4 ]

// console.log(arr.flat(Infinity));

// function flatten2(arr) {
//   let result = []
//   for(let item of arr){
//     if(Array.isArray(item)){
//       flatten
//     }
//   }


//   return result
// }

// split 字符串变成数组    join 数组变成字符串


function flatten4(arr) {
  while (arr.some(item => Array.isArray(item))) {
    arr = [].concat(...arr)
  }
  return arr
}

