function formateData(data) {
  let year = data.getFullYear()
  let month = (data.getMonth() + 1) < 10 ? '0' + (data.getMonth() + 1) : data.getMonth() + 1
  return [year, month]
}

export default formateData

export function formateHour(date) {
  let newDate = new Date(date)
  let hour = newDate.getHours() < 10 ? '0' + newDate.getHours() : newDate.getHours()
  let minutes = newDate.getMinutes() < 10 ? '0' + newDate.getMinutes() : newDate.getMinutes()
  return `${hour}:${minutes}`
}

