function formateData(data) {
  let year = data.getFullYear()
  let month = (data.getMonth() + 1) < 10 ? '0' + (data.getMonth() + 1) : data.getMonth() + 1
  let day = data.getDate() < 10 ? '0' + data.getDate() : data.getDate()
  return [year, month, day]
}

export default formateData

export function formateHour(date) {
  let newDate = new Date(date)
  let hour = newDate.getHours() < 10 ? '0' + newDate.getHours() : newDate.getHours()
  let minutes = newDate.getMinutes() < 10 ? '0' + newDate.getMinutes() : newDate.getMinutes()
  return `${hour}:${minutes}`
}

