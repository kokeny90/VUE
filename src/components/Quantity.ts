export class Quantity {
  value: number

  constructor(value: number = 0) {
    this.value = value
  }

  add(amount: number): Quantity {
    return new Quantity(this.value + amount)
  }

  subtract(amount: number): Quantity {
    return new Quantity(this.value - amount)
  }

  toString(): string {
    return this.value.toString()
  }
}
