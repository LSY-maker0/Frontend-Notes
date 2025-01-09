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

export function formateHourMinutes(timestamp) {
  const date = new Date(Number(timestamp));
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hours = date.getHours() < 10 ? '0' + date.getHours() : date.getHours();
  const minutes = date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes();
  return `${year}年${month}月${day}日 ${hours}:${minutes}`;
}

