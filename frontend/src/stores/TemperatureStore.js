import { defineStore } from "pinia";
import { ref, computed } from 'vue';

export const useTemperatureStore = defineStore('TemperatureStore', () => {

    // state
    const totalPeriod = ref(2);
    const dataset = ref([]);

    // getters (like computed prop in Vue)
    // to return a computed value based on the state of the store

    // actions (like methods in Vue)
    // actions: {
        // dynamic import of the data instead of using fetch or axios to get data from a REST API:
        // Instead of this: this.dataset = (await axios.get('some/end/point')).data
        // async fill() {
        //     this.dataset = (await import("../data/dataset.json")).default;
        // },}
        
    function initializeDataset() {
        dataset.value = [];
        if (1 <= totalPeriod.value && totalPeriod.value <= 24) {
            let interval = Math.floor(24 / totalPeriod.value);
            let j = 1;
            for (let i=0; i < totalPeriod.value; i++) {
                let temp = {"y": Math.floor(Math.random()*(35-20+1))+20, "x": 3600*(interval*i+j)};
                dataset.value.push(temp)
            }
        } else {
            totalPeriod.value = 1;
            dataset.value.push({"y": 30, "x": 3600})
        }

    }
    
    return { totalPeriod, dataset, initializeDataset }
    });