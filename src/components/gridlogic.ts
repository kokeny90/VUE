import { computed } from 'vue'
import { grititems } from '../composables/GridColumns'



// Function to update a field (triggered by grid)
export const total = computed(() => { 
  console.log("Computed recalculated!")
  return grititems.price.value * 2
})

export const total2 = computed(() => { 
  console.log("Computed grititems.make!")
  return grititems.make + " New value"
})
