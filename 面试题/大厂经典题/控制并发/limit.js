function ajax(time) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve()
    }, time)
  })
}

// ajax(1000)
// ajax(2000)
// ...

class Limit {
  constructor(paralleCount = 2) {
    this.runningCount = 0    // 正在执行的任务数量
    this.tasks = []     // 任务队列
    this.paralleCount = paralleCount  // 存储传入的最大并发数
  }
  add(task) {
    return new Promise((resolve, reject) => {
      this.tasks.push({
        task,
        resolve,
        reject
      })

      this._run()
    })
  }

  _run() {
    while (this.runningCount < this.paralleCount && this.tasks.length) {
      const { task, resolve, reject } = this.tasks.shift()   // 将任务队列里面的第一个任务取出来
      this.runningCount++

      task()
        .then(() => {   // 执行
          resolve()
          this.runningCount--   // 执行完后正在执行的任务数量 -1
          this._run()    // 递归执行
        })
        .catch(() => {
          reject()
          this.runningCount--
          this._run()
        })
    }
  }
}

const limit = new Limit(2)

function addTask(time, name) {
  limit
    .add(() => ajax(time))
    .then(() => {
      console.log(`任务${name}完成`);
    })
}

addTask(10000, 1)
addTask(2000, 2)
addTask(5000, 3)
addTask(1000, 4)
addTask(7000, 5)