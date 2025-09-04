<script setup>
//Props = data passed from parent to child component
defineProps({
  car: Object,
  index: Number
})
//Computed properties are fomulas that depend on reactive data
//watch is used to react to changes in reactive data
//Emits = events sent to parent component
const emit = defineEmits(['mark-seen'])
</script>

<template>
  <div class="border rounded p-3 mb-2 flex justify-between items-center">
    <div>
      <p><strong>Plate:</strong>{{ car.plate }}</p>
      <p><strong>Brand:</strong>{{ car.brand }}</p>
      <p><strong>Color:</strong>{{ car.color }}</p>
      <p class="text-sm text-gray-600">Seen {{ car.sightings }} times</p>
    </div>
    <button @click="emit('mark-seen', index)" class="bg-green-600 text-white px-3 py-2 rounded">+1</button>
  </div>
</template>
