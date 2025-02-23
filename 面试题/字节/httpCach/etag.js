const http = require('http')
const path = require('path')
const fs = require('fs')
const mime = require('mime')
const checksum = require('checksum')   // 计算文件的MD5值

const server = http.createServer((req, res) => {
  let filePath = path.resolve(__dirname, path.join('www', req.url))

  if (fs.existsSync(filePath)) {      // 判断文件是否存在
    const stat = fs.statSync(filePath)  // 获取文件信息
    const isDir = stat.isDirectory()   // 判断是否为文件夹

    if (isDir) {
      filePath = path.join(filePath, 'index.html')  // 如果是文件夹，默认返回index.html
    }

    if (!isDir || fs.existsSync(filePath)) {   // 向前端返回文件

      checksum.file(filePath, (err, sum) => {
        console.log(sum);

      })
      const resStream = fs.createWriteStream(filePath)
    }
  }


})

server.listen(3000)