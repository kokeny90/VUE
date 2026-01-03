<template>
  <div class="qty-field">
    <input
      type="number"
      v-model.number="model?.value.value"
      class="qty-input"
    />

    <select v-model="model?.unit" class="qty-unit">
      <option value="pcs">pcs</option>
      <option value="kg">kg</option>
      <option value="m">m</option>
      <option value="L">L</option>
    </select>
  </div>
</template>

<script setup lang="ts">
import type { Quantity } from './Quantity';

const model = defineModel<Quantity>()  // v-model support
</script>

<style scoped>
.qty-field {
  display: flex;
  gap: 6px;
  align-items: center;
}
.qty-input {
  width: 80px;
}
.qty-unit {
  width: 70px;
}
</style>
