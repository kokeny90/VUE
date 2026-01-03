<script setup lang="ts">

import { total2 } from '../components/gridlogic';
import { grititems } from '../composables/GridColumns'



</script>

<template>
  <div class="form">
     <div>
    <label>Make</label>
    <input v-model="grititems.make" />

    <label>Model</label>
    <input v-model="grititems.models" />

    <label>Price</label>
    <input v-model.number="grititems.price.value" />
  </div>

  <div>{{ total2 }}</div>
  </div>
</template>
