<template>
  <v-card
    class="mx-auto"
    max-width="368"
    style="margin-top: 20px;"
  >
    <v-card-item title="Sensor Measurements">
        <template v-slot:append>
            <v-icon icon="mdi-greenhouse" size="50"></v-icon>
        </template>
    </v-card-item>
    <v-divider></v-divider>
    <v-card-text class="py-0">
        <v-row no-gutters>
            <v-col class="text-h3" cols="6">{{ this.get_temp_value }}&deg;C</v-col>
            <v-col cols="6" class="text-right">
                <v-icon
                    icon="mdi-thermometer"
                    size="50"
                ></v-icon>
            </v-col>
        </v-row>
        <v-divider></v-divider>
        <v-row no-gutters>
            <v-col class="text-h3" cols="6">{{ this.get_humid_value }} %</v-col>
            <v-col cols="6" class="text-right">
                <v-icon
                    icon="mdi-water-percent"
                    size="50"
                ></v-icon>
            </v-col>
        </v-row>
        <v-divider></v-divider>
    </v-card-text>
    <v-expand-transition>
      <div v-if="expand">
        <div class="py-2">
          <v-slider
            v-model="time"
            :max="6"
            :step="1"
            :ticks="labels"
            class="mx-4"
            color="primary"
            density="compact"
            hide-details
            show-ticks="always"
            thumb-size="10"
          ></v-slider>
        </div>

        <v-list class="bg-transparent">
          <v-list-item
            v-for="item in this.forecast"
            :key="item.day"
            :title="item.day"
            :append-icon="item.icon"
            :subtitle="item.temp"
          >
          </v-list-item>
        </v-list>
      </div>
    </v-expand-transition>

    <v-divider></v-divider>

    <v-card-actions>
      <v-btn @click="this.expand = !this.expand">
        {{ !this.expand ? 'Full Report' : 'Hide Report' }}
      </v-btn>
    </v-card-actions>
  </v-card>
</template>


<script>
import { useSensorDataStore } from "../stores/SensorDataStore";
import { ref, computed } from 'vue';

export default {
  data() {
    return {
      timer: null,
      forecast: [
        { day: 'Tuesday', icon: 'mdi-white-balance-sunny', temp: '24\xB0/12\xB0' },
        { day: 'Wednesday', icon: 'mdi-white-balance-sunny', temp: '22\xB0/14\xB0' },
        { day: 'Thursday', icon: 'mdi-cloud', temp: '25\xB0/15\xB0' },
       ],
       time: 0,
       expand: false,
       labels: { 0: 'SU', 1: 'MO', 2: 'TU', 3: 'WED', 4: 'TH', 5: 'FR', 6: 'SA' },   
    }
  },

  setup() {
    const SensorDataStore = useSensorDataStore();
    //temperature = SensorDataStore.getTemp;
    //humidity = SensorDataStore.getHumid;
    return {
      SensorDataStore,
      // temperature,
      // humidity
    };
  },

  computed: {
    get_temp_value() {
      return this.SensorDataStore.temperature;
    },
    get_humid_value() {
        return this.SensorDataStore.getHumid;
    }
  },

  methods: {
    updateData() {
        this.SensorDataStore.fetchDat;
        console.log(this.SensorDataStore.data)
    }
  },

  async mounted() {
    this.SensorDataStore.initWS();
    // clearInterval(this.timer);
    // this.timer = setInterval(this.SensorDataStore.fetchData, 1000);
  },
  beforeUnmount() {
    this.SensorDataStore.closeSocket();
  }

};
</script>


