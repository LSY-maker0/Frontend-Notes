// const qing = {
//   name: '庆玲',
//   age: 18,
//   career: 'coder'
// }

// const feng = {
//   name: '凤',
//   age: 18,
//   career: 'AIGC'
// }


//开放封闭
function Coder(name, age) {
  this.name = name
  this.age = age
  this.career = 'coder';
  this.work = ['写代码', '改bug', '摸鱼']
}

function Product(name, age) {
  this.name = name
  this.age = age
  this.career = 'product';
  this.work = ['做需求', '订会议室', '催更']
}

function User(name, age, career) {
  this.name = name
  this.age = age
  this.career = career
}

const user = new User(name, age, career)