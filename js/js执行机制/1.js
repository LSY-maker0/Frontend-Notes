showName()
console.log(myname);


var myname = '张三'
function showName() {
  console.log('函数showName被执行');

}


// ======  编译
var myname
function showName() {
  console.log('函数showName被执行');
}
showName()
console.log(myname);

myname = '张三'
