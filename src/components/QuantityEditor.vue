<template>
  <div class="qty-editor">
    <input
      type="number"
      v-model.number="localValue"
      class="qty-input"
    />

    <select v-model="localUnit" class="qty-unit">
      <option value="pcs">pcs</option>
      <option value="kg">kg</option>
      <option value="m">m</option>
      <option value="L">L</option>
    </select>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Quantity } from './Quantity'

const props = defineProps(['value'])
const localValue = ref(props.value.value)
const localUnit = ref(props.value.unit)

function getValue() {
  return new Quantity(localValue.value, localUnit.value)
}

defineExpose({ getValue })
</script>

<style scoped>
.qty-editor {
  display: flex;
  gap: 6px;
  align-items: center;
}
.qty-input {
  width: 60px;
}
.qty-unit {
  width: 60px;
}
</style>