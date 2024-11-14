


// var a = 2
// function add(){
//   var b = 10
//   return a + b
// }
// add()

// var a = 2
// function add() {
//   return b + c
// }
// function addAll(b, c) {
//   var d = 10
//   var result = add(b, c)
//   return a + result + d
// }
// addAll(3, 6)

var a = 1
function fn(a) {
  var a = 2
  function a() { }
  var b = a
  console.log(a);

}
fn(3)