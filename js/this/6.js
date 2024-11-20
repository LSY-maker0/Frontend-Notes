// function foo() {
//   let bar = function () {
//     let baz = () => {
//       console.log(this);  //是外层函数且非箭头函数的

//     }
//     baz()
//   }
//   bar()
// }
// foo()



let Foo = () => {
  this.name = '张三'
}

let foo = new Foo()