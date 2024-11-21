// function Person() {
//   // let obj = {
//   //   name: '阿炜',
//   //   age: 18
//   // }
//   // Person.call(obj)
//   this.name = '阿炜'
//   this.age = 18
//   // obj.__proto__ = Person.prototype

//   //判断 Person() 的值如果是引用类型，则采用
//   // return Person() instanceof Object ? Person() : obj
// }

// // let p = new Person()

// // console.log(p);


function Person() {
  this.name = '阿炜'
  this.age = 18

  return []
}

let p = new Person()

console.log(p);  // []



