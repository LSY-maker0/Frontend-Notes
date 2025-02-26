function* foo(x) {
  let y = 2 * (yield (x + 1))
  let z = yield (y / 3)
  return (x + y + z)
}

let it = foo(5)    // new Generator()      // 迭代器
console.log(it.next(100));
console.log(it.next(12));
console.log(it.next(13));