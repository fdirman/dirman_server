import { defineStore } from "pinia";
import { ref, computed } from 'vue';
//import { axios } from 'axios';

const gateway = `ws://${window.location.hostname}/ws`

export const useSensorDataStore = defineStore('SensorDataStore', () => {

    const temperature = ref(1)
    const humidity = ref(0)
    const state = ref('State')
    const socket = ref(null)

    // Call this init function in mounted() in SensorData.vue
    function initWS () {
        socket.value = new WebSocket(gateway)
        socket.value.onopen = (event) => {
            console.log('WebSocket connection opened');
        }
        socket.value.onclose = (event) => {
            console.log('WebSocket connection closed')
            setTimeout(initWS, 2000)
        }
        socket.value.onmessage = getData
    }

    async function getData (event) {
        try {
            console.log(event.data)
            var res = JSON.parse(event.data)
            temperature.value = res.temp
            humidity.value = res.hum
            state.value = res.state

        } catch (error) {
            alert(error)
            console.log(error)
        }
        console.log(temperature, humidity)
    }

    function closeSocket() {
        if (socket.value) {
            socket.value.close()
        }
    }

    const getTemp = computed(() => temperature.value)
    const getHumid = computed(() => humidity.value)
    // const fetchDat = computed(() => fetchData())

    return {initWS, temperature, humidity, state, getData, getHumid, getTemp, closeSocket}
})

