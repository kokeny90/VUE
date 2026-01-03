<script setup lang="ts">
import MyGrid from './components/MyGrid.vue'
import { grititems } from './composables/GridColumns'
import  BaseForm  from './Views/BaseForm.vue'

</script>



<template>
  <BaseForm />
  <MyGrid />
  <pre>{{ grititems }}</pre>
</template>