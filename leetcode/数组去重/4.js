// let obj = {
//   name: 'john',
//   age: 25,
//   city: 'New Work'
// }
// let obj = {

// }
let arr = [1, 2, 3, 1, 2]
function unique(arr) {
  // let obj = {}
  // for (let i = 0; i < arr.length; i++) {
  //   if (!obj[arr[i]]) {
  //     obj[arr[i]] = true
  //   }
  // }

  // return Object.keys(obj).map(Number)

  let obj = {}
  return arr.filter((item, index, array) => {
    return obj[item] ? false : (obj[item] = true)
  })
}

console.log(unique(arr));
