<template>

<v-layout class="contentArea">
  
  <!-- <div>
    <canvas id="chart" style="height: 500px; width: 100%; border:1px solid #000f00; display: flex;">
    </canvas>
  </div> -->
  <v-app-bar
    color="deep-purple lighten-5"
    density="compact"
    :elevation="6"
  >
    <template v-slot:prepend>
      <v-app-bar-nav-icon
        variant="text"
        @click.stop="drawer = !drawer"
      ></v-app-bar-nav-icon>
    </template>

    <v-app-bar-title>Page 1</v-app-bar-title>

    <template v-slot:append>
      <v-btn
        icon="mdi-arrow-left-bold-circle-outline"
        :disabled="disableLeftButton"
        @click="goToPreviousChart()"
      ></v-btn>
      <v-btn
        icon="mdi-arrow-right-bold-circle-outline"
        :disabled="disableRightButton"
        @click="goToNextChart()"
      ></v-btn>
    </template>
  </v-app-bar>
  <v-navigation-drawer
    v-model="drawer"
    temporary
    rounded
    width="120"
  >
    <v-list :items="items"></v-list>
  </v-navigation-drawer>

  <v-app-bar
  density="compact"
  color="white"
  :elevation="6"
  class="scrollable"
  >
    <template v-slot:prepend>
      <v-select
      placeholder="Choose a record"
      density="compact"
      class="mySelect"
      bg-color="indigo darken-4"
      color="white"
      clearable
      variant="solo"
      :items=oldRecordings
      v-model="current_record"
      ></v-select>      
    </template>
    
    <template v-slot:append>
      <v-btn prepend-icon="mdi-check" class="buttonSave" color="white" @click="dialog = true">
        <b>SAVE</b>
      </v-btn>
        <v-dialog v-model="dialog" scrollable>
          <v-card location="center">
            <v-card-text>
              Add these settings to the record list and save?
            </v-card-text>
            <v-divider></v-divider>
            <v-card-actions>
              <v-row class="row1 justify-space-around align-center">
                <v-btn color="blue" @click="saveAndPrint('Saved!')" variant="outlined">
                  No, save without adding to the list.
                </v-btn>
                <v-btn color="blue" @click="dialogNewRecord=true" variant="outlined">
                  Yes, create new record.
                </v-btn>
                
                <v-dialog v-model="dialogNewRecord" scrollable>
                  <v-card>
                    <v-card-text>
                      <v-text-field
                        label="Record name"
                        v-model="new_record_name"
                        @click="getNewRecordName()"
                        required
                      ></v-text-field>
                    </v-card-text>
                    <v-card-actions>
                      <v-spacer></v-spacer>
                      <v-btn
                        color="blue-darken-1"
                        variant="text"
                        @click="dialogNewRecord=false">Close</v-btn>
                      <v-btn
                        color="blue-darken-1"
                        variant="text"
                        @click="createNewRecord('A new record has been created!')">Save</v-btn>
                    </v-card-actions>
                  </v-card>
                </v-dialog>
              </v-row>

            </v-card-actions>
          </v-card>
        </v-dialog>
      <v-btn
        prepend-icon="mdi-delete" class="buttonDelete" color="white" @click="dialogDelete = true"> <b>Delete Record</b>
      </v-btn>
      <v-dialog v-model="dialogDelete" scrollable>
        <v-card location="center">
          <v-card-text>
            <div v-if="this.current_record">
              Remove <b>{{ this.current_record }}</b> from the list?
            </div>
            <div v-else>
              First, select a record!
            </div>
          </v-card-text>
          <v-divider></v-divider>
          <v-card-actions>
            <v-row class="justify-space-around align-center">
              <v-btn color="blue-darken-1" variant="outlined" @click="deleteRecording('Record deleted!')">
                Yes
              </v-btn>
              <v-btn color="blue-darken-1" variant="outlined" @click="dialogDelete=false">
                No
              </v-btn>
            </v-row>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </template>
  </v-app-bar>

  <v-main fluid>
    <v-row>
      <v-col cols="3">
        <v-text-field
          v-model="this.temperatureStore.totalPeriod"
          :model-value="this.temperatureStore.totalPeriod"
          ref="periodNr"
          label="Number of Periods"       
          type="number"
          variant="outlined"
          density="compact"
          style="width: 180px; margin-left: 10px; margin-top: 20px;"
          min="1"
          max="24"
          step="1"
          :rules="[v => v >= 1 && v <= 24 || 'The number of periods can be a minimum of 1 and a maximum of 24.']"
          append-inner-icon="mdi-check"
          @click:appendInner="updateChart"
        ></v-text-field>
      </v-col>
    </v-row>
    <v-col cols="12" md="11">
      <canvas id="chart"></canvas>
    </v-col>
  </v-main>

</v-layout>
</template>

<script>
import { Chart, registerables } from 'chart.js'
// load the options file externally for better readability of the component.
// In the chartOptions object, make sure to add "dragData: true" etc.
import chartSettings from '../assets/labour.js'

import 'chartjs-plugin-dragdata'
import zoomPlugin from 'chartjs-plugin-zoom'

import { useTemperatureStore } from "../stores/TemperatureStore";
import {ref} from 'vue'

export default {
  setup() {
    const temperatureStore = useTemperatureStore();
    return {
      myData: chartSettings.data,
      myOpt: chartSettings.options,
      myType: chartSettings.type,
      myPlug: chartSettings.plugins,
      disableLeftButton: true,
      disableRightButton: false,
      temperatureStore
    }
  },
  data() {
    return {
      dialog: false,
      dialogNewRecord: false,
      dialogDelete: false,
      oldRecordings: ['Data_04/01/2023', 'Data_16/01/2023', 'Data_17/01/2023'],
      new_record_name: null,
      current_record: null,
      drawer: false,
      iconHide: false,
      items: [
        {
          title: 'Page 1',
          value: 'page1',
        },
        {
          title: 'Page 2',
          value: 'page2'
        }
      ],
    }
  },
  watch: {
    group() {
      this.drawer = false
    },
  },
  mounted() {
    Chart.register(...registerables)
    Chart.register(zoomPlugin);
    this.createChart('chart', this.chartSettings)
    console.log('MOUNTED!')
  },

  methods: {
    saveAndPrint(message) {
      alert(message);
      this.dialog = false;
    },
    createNewRecord(message) {
      this.oldRecordings.push(this.new_record_name);
      alert(this.new_record_name + ' : ' + message);
      this.dialogNewRecord = false;
      this.dialog = false;
      this.current_record = this.new_record_name;
      this.new_record_name = null;
    },
    deleteRecording(message) {
      let idx = this.oldRecordings.indexOf(this.current_record);
      if (idx > -1) {
        this.oldRecordings.splice(idx, 1);
      }
      alert(this.current_record + ' : ' + message);
      this.dialogDelete = false;
      this.current_record = null;
    },
    getNewRecordName() {
      const date = new Date();
      let month = date.getMonth() + 1;
      let rec_name = `Data_${date.getDate().toString().padStart(2, "0")}/${month.toString().padStart(2, "0")}/${date.getFullYear()}`;
      if (this.oldRecordings.includes(rec_name)) {
        let len = this.oldRecordings.filter(rec => rec.startsWith(rec_name)).length;
        this.new_record_name = rec_name + `_(${len+1})`;
      } else {
        this.new_record_name = rec_name;
      }
    },
    updateDataset(e, datasetIndex, index, value) {
        console.log(e, datasetIndex, index, value)
        console.log(this.myData.datasets[datasetIndex].data[index])
        //this.myData.datasets[datasetIndex].data[index] = value;
        //this.myChart.data.datasets[datasetIndex].data[index] = value;
        //this.myChart.update();
    },
    // checkOutsideDataPoint(eventOutside) {
    //     if (eventOutside) {
    //           return 'xy'
    //         }
    //     return ''
    // },
    createChart(chartId, settings) {
      const ctx = document.getElementById(chartId).getContext('2d')
      this.myOpt.plugins.dragData.onDragEnd = this.updateDataset
      this.temperatureStore.initializeDataset();
      this.myData.datasets[0].data = this.temperatureStore.dataset;
      //this.myOpt.plugins.zoom.pan.mode = this.checkOutsideDataPoint
      this.myChart = new Chart(ctx, {
        type: this.myType,
        data: this.myData,
        options: this.myOpt,
        plugins: this.myPlug,
      })

    },
    updateChart() {
      if (1 <= this.temperatureStore.totalPeriod && this.temperatureStore.totalPeriod <= 24) {
        this.myChart.destroy();
        this.createChart('chart', this.chartSettings)
      }

    }
  }
}
</script>
<style scoped>

.contentArea {
  height: 100%;
}

/* .container {
  max-width: 1300px;
  margin: 30px auto;
  overflow: auto;
  min-height: 0px;
  max-height: 600px;
  border: 2px solid rgba(47, 133, 90, 0.5);
  padding: 30px;
  border-radius: 5px;
  background-color: rgba(47, 133, 90, 0.1);
} */

.buttonSave {
  background-color: rgb(102,187,106);
  margin-right: 2px;
}

.buttonDelete {
  background-color: rgb( 239, 83, 80);
}
.pageCard{
  margin-top: 10px;
  height: 50px;
  min-width: 200px;
  
}

@media (min-width: 401px) {
  .mySelect {
  min-width: 180px;
  max-width: 220px;
  margin-top: 10px;
  max-height: 50px;
  margin-right: 2px;
}
}

@media (max-width: 400px) {
  .mySelect {
    min-width: 60px;
    margin-top: 10px;
    max-height: 50px;
    margin-right: 2px;
  }
  .scrollable {
    overflow-x: scroll;
  }
}

.rowSecond{
  background-color: rgba(47, 133, 90, 0.2);
  margin-left: 0px;
  padding-bottom: 7px;
}

.buttonDirection {
  margin-top: 20px;
}

@media (max-width: 1024px) {
  .row1 {
    height: 150px !important;
  }
}

</style>
