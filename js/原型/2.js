// Person.prototype  --- 原型  也是一个对象

Person.prototype.str = 'hello'
function Person() {
  this.name = 'john'
  this.age = 20
}
let p = new Person()
console.log(p.str);
