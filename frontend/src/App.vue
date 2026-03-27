<script>
import SideBar from './components/SideBar.vue'
// import { useTemperatureStore } from "./stores/TemperatureStore";
// const temperatureStore = useTemperatureStore();
//temperatureStore.fill();
export default {
  name: 'App',
  components: { SideBar },
}
</script>

<template>
  <VApp>
    <SideBar/>
    <VMain></VMain>
  </VApp>
</template>
