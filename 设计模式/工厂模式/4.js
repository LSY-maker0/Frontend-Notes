function User(name, age, career, work) {
  this.name = name
  this.age = age
  this.career = career
  this.work = work
}

function Factory(name, age, career) {
  let work = null
  switch (career) {
    case 'coder':
      work = ['写代码', '改bug', '摸鱼']
      return User(name, age, career, work)
    case 'product':
      work = ['做需求', '订会议室', '催更']
      return User(name, age, career, work)
    case 'boss':
      work = ['喝茶', '看报', '见客户']
      return User(name, age, career, work)
  }
}