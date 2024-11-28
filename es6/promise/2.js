function a() {
  setTimeout(() => {
    console.log('a 执行完毕');
    b()
  }, 1000)
}

function b() {
  console.log('b 执行完毕');

}

a()