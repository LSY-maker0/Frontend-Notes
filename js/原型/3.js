Car.prototype.name = 'su7'
Car.prototype.name = '1400'
Car.prototype.name = '5000'

function Car(color, owner) {
  // this.name = 'su7'
  // this = '1400'
  // this.name = '5000'
  this.color = color
  this.owner = owner
}

let car1 = new Car('red', '阿炜')
let car2 = new Car('green', '小朱')