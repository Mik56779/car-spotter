<script setup>
import { ref } from 'vue';
import CarCard from '../components/CarCard.vue';

const cars = ref([
  { plate: "ABC123", brand: "Toyota", color: "Red", sightings: 3 },
  { plate: "XYZ789", brand: "Honda", color: "Blue", sightings: 2 }
])

const markSeen = (index) => {
  cars.value[index].sightings++
}
</script>

<template>
  <div class="p-6">
    <h1 class="text-xl font-bold mb-4">
      Car List
    </h1>
    <router-link to="/" class="text-blue-600 underline">
      Back Home
    </router-link>
    <ul class="mt-4 space-y-2">
      <CarCard v-for="(car, index) in cars" :key="index" :car="car" :index="index" @mark-seen="markSeen" />
    </ul>
  </div>
</template>
