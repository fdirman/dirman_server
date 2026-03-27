<template>
<div class="container">
  <Line id="my-chart-id" :options="chartOptions" :data="chartData" />
</div>
</template>

<script>
import { Line } from "vue-chartjs";
import 'chartjs-plugin-dragdata'
import canvasBackgroundColor from '../assets/labour.js'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default {
  name: "LineChart",
  components: { Line },
  data() {
    return { 
      chartData: {
        labels: [
          "0",
          "1",
          "2",
          "3",
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
          "16",
          "17",
          "18",
          "19",
          "20",
          "21",
          "22",
          "23",
          "24",
        ],
        datasets: [
          {
            label: "Temperature",
            fill: true,
            pointBackgroundColor: function (context) {
              const index = context.dataIndex;
              const value = context.dataset.data[index];
              return value > 30 ? "red" : "green";
            },
            yAxisID: "T",
            data: [{"x":0, "y":20}, {"x":0, "y":25}, ],
            backgroundColor: "rgba(165, 9, 255, 0.5)",
            borderColor: "rgba(165, 9, 255, 0.5)",
            pointRadius: 5,
          },
          {
            label: "Humidity",
            backgroundColor: "#4169E1",
            yAxisID: "H",
            data: [40, 45, 43, 50, 55, 54, 50, 60],
            borderColor: "#4169E1",
            pointRadius: 5,
          },
        ],
      },
      plugins: [canvasBackgroundColor],
      chartOptions: {
        responsive: true,
        plugins: {
      //     zoom: {
      //   limits: {
      //     x: 'original',
      //     T: 'original'
      //   },
      //   pan: {
      //     enabled: true,
      //     modifierKey: 'ctrl',

      //   },
      //   zoom: {
      //     wheel: {
      //       enabled: true,
      //     },
      //     pinch: {
      //       enabled: true
      //     },
      //     mode: 'xy'
      //   }
      // }, 
          responsive: true,
          dragData: {dragX: true, round: 1,
            showTooltip: true,},
          legend: {
            labels: {
              font: {
                size: 20,
              },
            },
          },
        },
        lineTension: 0.3,
        scales: {
          T: {
            beginAtZero: true,
            grid: {
              drawTicks: true,
              color: (context) => {
                if (context.tick.value === 32 || context.tick.value === 25) {
                  /* 32 derece üst sıcaklık sınırımız */
                  return "red";
                } else if (context.tick.value % 5 == 0) {
                  return "rgba(1,1,1, 0.3)";
                } else {
                  return "rgba(0,0,0, 0.1)";
                }
              },
              lineWidth: (context) => {
                /* 30 derece üst sıcaklık sınırımız, 25 alt sınır */
                if (context.tick.value === 32 || context.tick.value === 25) {
                  return 2;
                } else {
                  return 1;
                }
              },
              tickWidth: 1,
              tickColor: (context) => {
                if (context.tick.value === 32 || context.tick.value === 25) {
                  return "red";
                } else if (context.tick.value % 5 == 0) {
                  return "rgba(1,1,1, 0.3)";
                } else {
                  return "rgba(0,0,0,0)";
                }
              },
            },
            max: 50,
            position: "left",
            font: {
              size: 5,
            },
            ticks: {
              stepSize: 1,
              autoSkip: false,
              beginAtZero: true,
              color: (context) => {
                if (context.tick.value === 32 || context.tick.value === 25) {
                  return "red";
                } else if (context.tick.value % 5 == 0) {
                  return "rgb(165, 9, 255)";
                } else {
                  return "rgba(0,0,0,0)";
                }
              },
              font: {
                size: 12,
              },
            },
            title: {
              display: true,
              text: "Temperature ( °C )",
              color: "rgb(165, 9, 255)",
              font: {
                size: 20,
              },
              padding: 20,
            },
          },
          H: {
            stacked: true,
            beginAtZero: true,
            max: 100,
            position: "right",
            ticks: {
              beginAtZero: true,
              color: "#4169E1",
              major: {
                enabled: true,
                fontStyle: "bold",
                fontColor: "#FF0000",
              },
            },
            title: {
              display: true,
              text: "Humidity ( % )",
              color: "#4169E1",
              font: {
                size: 20,
              },
              padding: 10,
            },
          },
          x: {
            title: {
              display: true,
              text: "Saat",
              font: {
                size: 20,
              },
            },
          },
        },
      },
    };
  },
};
</script>

<style scoped>
.container {
  max-width: 1300px;
  margin: 30px auto;
  overflow: auto;
  min-height: 0px;
  max-height: 600px;
  border: 2px solid rgba(47, 133, 90, 0.5);
  padding: 30px;
  border-radius: 5px;
  background-color: rgba(47, 133, 90, 0.1);
}
</style>
