<script setup>
defineProps({
  plate: String,
  brand: String,
  color: String
})

const emit = defineEmits(["update:car"])
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold">Car sightings</h1>
    <input :value="plate" placeholder="Enter plate number" class="border p-2 rounded mr-2" />
    <input :value="brand" placeholder="Enter car brand" class="border p-2 rounded mr-2" />
    <input :value="color" placeholder="Enter car color" class="border p-2 rounded" />
    <div class="mt-4">
      <p><strong>Plate:</strong>{{ plate }}</p>
      <p><strong>Brand:</strong>{{ brand }}</p>
      <p><strong>Color:</strong>{{ color }}</p>
      <p><strong>Sightings:</strong> {{ sightings }}</p>
    </div>
    <button @click="emit('update:car', { plate, brand, color })"
      class="mt-4 bg-green-600 text-white px-4 py-2 rounded">Add Car</button>
  </div>
</template>
