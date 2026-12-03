<template>
  <Dialog v-model:visible="store.visible" modal :showHeader="false" class="w-5/6 md:w-[600px]">
    <div class="grid md:ml-7 lg:mx-7 pt-4 text-center justify-center">
      <div class="col-span-12 items-center">
        <div v-for="(technician, index) in store.technicians" :key="index" class="col-span-12 text-lg">
          {{ technician.employeeAlias }} - {{ technician.locationDescription }}
        </div>

        <div class="col-span-12 mt-4">
          <Button @click="store.hide()">Close</Button>
        </div>
      </div>
    </div>
  </Dialog>
</template>

<script setup>
import { useTechniciansOtherLocationStore } from '@/stores/location/techniciansOtherLocationStore'

const store = useTechniciansOtherLocationStore()
</script>
