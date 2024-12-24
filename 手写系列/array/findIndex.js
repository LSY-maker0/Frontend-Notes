let arr = ['a', 'b', 'c', 'd', 'e'];

Array.prototype.my_findIndex = function (cb) {
  for (let i = 0; i < this.length; i++) {
    if (cb(this[i], i, this) === this[i]) {
      return i
    }
  }
  return -1
}

const res = arr.my_findIndex((item, index, arr) => {
  return item === 'z'
})

console.log(res);
