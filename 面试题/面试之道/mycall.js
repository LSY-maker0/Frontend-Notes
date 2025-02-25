const obj = {
  a: 1
}

function foo(x, y) {
  console.log(this.a, x + y);
  return 'hello'
}

foo.call(obj, 2, 3); // 1 5

Function.prototype.mycall = function (context, ...args) {
  if (typeof (this) !== 'function') {
    throw new TypeError('this must be a function');
  }
  context = context || window;

  const key = Symbol('fn')
  context[key] = this
  let res = context[key](...args);
  delete context[key]
  return res
}

Function.prototype.myapply = function (context, args) {
  if (typeof (this) !== 'function') {
    throw new TypeError('this must be a function');
  }
  context = context || window;

  const key = Symbol('fn')
  context[key] = this
  let res = context[key](...args);
  delete context[key]
  return res
}

// const res = foo.mycall(obj, 2, 3); // 1 5
const res = foo.myapply(obj, [2, 3])
console.log(res); // hello