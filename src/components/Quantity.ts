import { ref } from "vue"

export class Quantity {
  value = ref(0) 
  unit= ref("")

  constructor(v: number, u = 'pcs') {
    this.value.value = v
    this.unit.value = u
  }

  set(v: number) {
    this.value.value = v
  }
}
