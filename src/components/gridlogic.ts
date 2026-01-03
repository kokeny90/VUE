import { computed } from 'vue'
import { grititems } from '../composables/GridColumns'



// Function to update a field (triggered by grid)
export const total = computed(() => { 
  console.log("Computed recalculated!") // ← this will fire on row change 
  return grititems.price.value * 2

 })


export function calcRowTotal(row: any) {
  return row.price.value * 5
}