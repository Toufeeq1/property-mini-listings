<script>
import Card from '../components/Card.vue'
import NavBar from '@/components/NavBar.vue';

export default {
  name: 'HomeView',
  components: {
    Card,
    NavBar
  },
}
</script>

<template>
  <main>
    <NavBar />
    <Card />
  </main>
</template>
