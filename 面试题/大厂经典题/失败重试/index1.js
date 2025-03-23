function retry(fn, maxTimes) {
  let count = 1

  return new Promise((resolve, reject) => {
    const reqeat = () => {
      fn()
        .then((res) => {
          resolve(res)
        })
        .catch((err) => {
          count++
          if (count < maxTimes) {
            reqeat()
          } else {
            reject(err)
          }
        })
    }

    reqeat()
  })
}

function test() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const time = Math.floor(Math.random() * 10)
      console.log(time);

      if (time < 8) {
        reject('失败')
      } else {
        resolve('成功')
      }
    }, 1000)
  })
}

retry(test, 3)
  .then(res => {
    console.log(res);
  })
  .catch(err => {
    console.log(err);
  }
  )