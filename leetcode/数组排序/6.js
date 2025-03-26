let arr = [2, 4, 7, 3, 5, 1]
function quickSort(arr) {
  if (arr.length <= 1) {
    return arr
  }
  let left = []
  let right = []
  let middleIndex = Math.floor(arr.length / 2)
  let middle = arr.splice(middleIndex, 1)[0]

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < middle) {
      left.push(arr[i])
    } else {
      right.push(arr[i])
    }
  }

  return [...quickSort(left), middle, ...quickSort(right)]
}

console.log(quickSort(arr));
