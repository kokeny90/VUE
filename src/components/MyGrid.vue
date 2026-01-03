<template>
  <div style="height: 400px; width: 600px;">
    <AgGridVue
      class="grid"  
      :columnDefs="columnDefs"
      :rowData="rowData"
     

    />
  </div>
</template>



<script setup lang="ts">
import {   ref } from 'vue'
import { AgGridVue } from 'ag-grid-vue3'


import type { ValueGetterParams, ValueSetterParams } from 'ag-grid-community'
import {  total } from './gridlogic';
import { grititems } from '../composables/GridColumns';



const rowData = ref([ grititems ])

const columnDefs = ref([
  { field: 'make' },
  { field: 'model ' },
  { 
    field: 'price',
    editable: true,
    valueGetter: (params: ValueGetterParams) => params.data.price.value,
    valueSetter: (p: ValueSetterParams) => {
       p.data.price.value = Number(p.newValue)
        return true
    }


    

  },
  { headerName: 'Total', 
    valueGetter: () => total.value
   }
])




</script>

<style scoped>
.grid{
    height: 100%;
    width: 100%
}
</style>

