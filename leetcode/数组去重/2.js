const arr = [1, 2, 3, 4, 2, 1]

function unique() {
  let newArr = []
  for (let i = 0; i < arr.length; i++) {
    if (newArr.indexOf(arr[i]) === -1) {     // !newArr.includes(arr[i])
      newArr.push(arr[i])
    }
  }

  return newArr
}

console.log(unique(arr));
