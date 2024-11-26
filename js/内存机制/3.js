function fn(person) {
  person.age = 19
  person = {
    name: '庆玲',
    age: 19
  }
  return person
}
const p1 = {
  name: '凤如',
  age: 18
}
const p2 = fn(p1)

console.log(p1);
console.log(p2);





























// function foo() {
//   var a = 1
//   var b = a
//   var c = { name: '熊总' }
//   var d = c
// }

// foo()
