function formateData(data) {
  let year = data.getFullYear()
  let month = (data.getMonth() + 1) < 10 ? '0' + (data.getMonth() + 1) : data.getMonth() + 1
  return [year, month]
}



export default formateData