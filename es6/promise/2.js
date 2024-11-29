function a() {
  setTimeout(() => {
    console.log('a 执行完毕');
  }, 1000)
}

function b() {
  console.log('b 执行完毕');
}

a()
b()