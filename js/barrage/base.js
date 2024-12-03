// Person.prototype.like = function () {
//   return `${this.name} 爱泡脚`
// }

// function Person() {
//   this.name = '梁总';
//   this.age = 18;
// }

// Person.say = function () {
//   return '边弹琴边泡脚'
// }

// let p = new Person()
// console.log(p.like());  //p.say is not a function


class Person {
  constructor(name, age) {   //  构造函数
    this.name = '梁总';
    this.age = 18;
  }

  like() {
    return `${this.name}爱泡脚`
  }

  static say() {
    return '边弹琴边泡脚'
  }
}

let p = new Person();
console.log(p.like()); 
