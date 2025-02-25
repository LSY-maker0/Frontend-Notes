let arr = [1, 2, 3]

// const res = arr.map((item, index, arr) => {
//   // console.log(item, index, arr);
//   return item * 2;
// })

// const res = arr.filter((item, index, arr) => {
//   return item > 2
// })

// const res = arr.reduce((prev, cur, index, arr) => {
//   // console.log(prev, cur, index, arr);
//   // return 9

//   return prev + cur;
// }, 0)

// arr.forEach((item, index, arr) => {
//   try {
//     if (item === 3) {
//       throw new Error('循环终止')
//     }
//     console.log(item);
//   } catch (error) {
//     console.log('循环终止');

//   }
// })

for (let item of arr) {
  if (item === 3) {
    break
  }
  console.log(item);
}


