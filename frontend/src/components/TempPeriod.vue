<template>
  <v-container>
    <v-expansion-panel>
      <v-expansion-panel-title v-slot="{ open }"
      >
        <v-row no-gutters>
          <v-col cols="12" class="d-flex justify-start" md="2">
            Periyod Başlangıç ve Bitiş
          </v-col>
          <v-col
            cols="12"
            class="text--secondary"
            sm="10"
          >
            <v-fade-transition leave-absolute>
              <span v-if="open">Periyod ne zaman başlasın ve bitsin?</span>
              <v-row
                v-else
                no-gutters
                style="width: 100%"
              >
                <v-col cols="6" class="justify-start">
                  Başlangıç:&nbsp;&nbsp;<b>{{ period.start || '-' }}</b>&nbsp;&nbsp;(saat:dk)
                </v-col>
                <v-col cols="6" class="d-flex justify-end">
                  Bitiş:&nbsp;&nbsp;<b>{{ period.end || '-' }}</b>&nbsp;&nbsp;(saat:dk)
                </v-col>              
              </v-row>
            </v-fade-transition>
          </v-col>
        </v-row>
      </v-expansion-panel-title>
      <v-expansion-panel-text>
        <v-row
          justify="space-around"
          no-gutters
        >
          <v-col cols="3">
            <v-text-field
              v-model="period.start"
              label="Periyod Başlangıç"
              type="time"
            ></v-text-field>
          </v-col>
          <v-col cols="3">
            <v-text-field
              v-model="period.end"
              label="Periyod Bitiş"
              type="time"
            ></v-text-field>
          </v-col>
        </v-row>
      </v-expansion-panel-text>
    </v-expansion-panel>
    <v-container fluid>
      <v-divider thickness="2" color="rgba(1,1,1,1)"></v-divider>

      <MySlider customLabel="Isıtma (°C)"/>
      <MySlider customLabel="Tepe Pencere (°C)"/>
      <MySlider customLabel="Yan Pencere (°C)"/>
      <MySlider customLabel="Alın Fan (°C)"/>
      <MySlider customLabel="Petek Pompa (°C)"/>
      <MySlider customLabel="Isı Perde (°C)"/>
      <MySlider customLabel="Gölge (°C)"/>
      <MySlider customLabel="Sisleme (°C)"/>
      <MySlider customLabel="Dış/İç Limit (°C)"/>

    </v-container>
  </v-container>

</template>
  
  <script>
  import Slider from './Slider.vue'
  import MySlider from './MySlider.vue'
  export default {
    data: () => ({
      time: null,
      period: {
        name: '',
        start: null,
        end: '',
      }
    }),
    props: {},
    components: { Slider, MySlider },
  }
  </script>
