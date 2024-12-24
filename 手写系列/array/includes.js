let arr = ['a', 'b', 'c', 'd', 'e', 'f'];

Array.prototype.my_includes = function (item, ...args) {
  let index = 0
  if (args.length && !Number.isNaN(Number(args[0]))) {
    index = Number(args[0])
  } else {
    index = 0
  }
  for (let i = index; i < this.length; i++) {
    if (item === this[i]) return true
  }
  return false
}

const res = arr.my_includes('a', 'hello')

console.log(res);
