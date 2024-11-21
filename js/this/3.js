function foo() {
  console.log(this.a);
}
const obj = {
  a: 1,
  fun: foo
}
const obj2 = {
  a: 2,
  b: obj
}

obj2.b.fun()