// const arr = [8, 7, 3, 4, 2, 1, 2, 1, 2, 1]

// arr.sort((a, b) => {
//   return b - a
// })

// console.log(arr);


// const arr2 = arr.filter((item, index, arr) => {
//   return item <= 2
// })  //过滤
// console.log(arr2);

const arr = [1, 2, 3, 4, 1, 2]
function unique(arr) {
  return [...arr].sort().filter((item, index, array) => !index || item !== array[index - 1])
}

console.log(unique(arr));
