

function bar() {
  console.log(myname);
}

function foo() {
  var myname = '张三'
  bar()
  console.log(myname);
}

var myname = '李四'
foo()

















// function main() {
//   let count = 2
//   function foo() {
//     let count = 3
//     function bar() {
//       let count = 4
//     }
//     bar()
//   }
//   foo()
// }
// main()


//foo=》bar=》main=》全局    //作用域链