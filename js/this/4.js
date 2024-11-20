function foo(x, y) {
  console.log(this.a, x + y);
}


var obj = {
  a: 1
}

// foo.call(obj, 2, 3)      // Object.prototype.call = fun

// foo.apply(obj, [2, 3])

let bar = foo.bind(obj, 2, 3)  // 或 bar(2,3)
bar()