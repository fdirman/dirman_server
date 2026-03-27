const myColors = {
  0: "rgb(224, 247, 250)",
  1: "rgb(178, 235, 242)",
  2: "rgb(128, 222, 234)",
  3: "rgb(77, 208, 225)",
  4: "rgb(38, 198, 218)",
  5: "rgb(0, 172, 193)",
  6: "rgb(0, 151, 167)",
  7: "rgb(232, 245, 233)",
  8: "rgb(200, 230, 201)",
  9: "rgb(165, 214, 167)",
  10: "rgb(129, 199, 132)",
  11: "rgb(102, 187, 106)",
  12: "rgb(67, 160, 71)",
  13: "rgb(56, 142, 60)",
  14: "rgb(227, 242, 253)",
  15: "rgb(187, 222, 251)",
  16: "rgb(144, 202, 249)",
}
const transitionIntMillisec = 0;
const xMinSec = 0;
const xMaxSec = 86400;
const temperatureMax = 50;
const stepSizeT = 0.5;

//import { useTemperatureStore } from "../stores/TemperatureStore";
// export async function initialize() {
//   let { useTemperatureStore } = await import("../stores/TemperatureStore");
//   const temperatureStore = useTemperatureStore();
//   temperatureStore.initializeDataset();
//   return temperatureStore;
// }

export const dataset1 = {
  data: null,
  pointRadius: 7,
  fill: false,
  type: 'line',
  backgroundColor: "black",
  yAxisID: "T",
  lineTension: 0.2,
  label: "Temperature",
  line: true,
  borderColor: 'rgba(1,1,1,0.7)',
  pointHitRadius: 25
};


const canvasBackgroundColor = {
  id: 'canvasBackgroundColor',
  beforeDraw(chart, args, pluginOptions) {
    //console.log(data2)
    const { ctx, chartArea: {top,bottom,left,right,width, height}, scales: {x,T}} = chart;
    for (let i=0; i < dataset1.data.length-1; i++) {
      ctx.fillStyle = myColors[i];
      ctx.fillRect(
        x.getPixelForValue(dataset1.data[i].x-transitionIntMillisec/2),
        top,
        x.getPixelForValue(dataset1.data[i+1].x + transitionIntMillisec)-x.getPixelForValue(dataset1.data[i].x),
        height
      );
      ctx.lineWidth = 3;     
      ctx.beginPath();
      ctx.setLineDash([5, 16]);
      ctx.moveTo(
        x.getPixelForValue(dataset1.data[i].x),
        T.getPixelForValue(dataset1.data[i+1].y),
      );
      ctx.lineTo(
        x.getPixelForValue(dataset1.data[i+1].x),
        T.getPixelForValue(dataset1.data[i+1].y)
      );

      ctx.stroke();
    }
    ctx.fillStyle = myColors[dataset1.data.length-1];
    ctx.fillRect(
      left,
      top,
      x.getPixelForValue(dataset1.data[0].x + transitionIntMillisec/2)-left,
      height
    )
    ctx.fillRect(
      x.getPixelForValue(dataset1.data[dataset1.data.length-1].x-transitionIntMillisec/2),
      top,
      right - x.getPixelForValue(dataset1.data[dataset1.data.length-1].x-transitionIntMillisec/2),
      height
    )
    ctx.beginPath();
    ctx.moveTo(
      left,
      T.getPixelForValue(dataset1.data[0].y),
    );
    ctx.lineTo(
      x.getPixelForValue(dataset1.data[0].x),
      T.getPixelForValue(dataset1.data[0].y)
    );
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(
      right,
      T.getPixelForValue(dataset1.data[0].y),
    ); 
    ctx.lineTo(
      x.getPixelForValue(dataset1.data[dataset1.data.length-1].x),
      T.getPixelForValue(dataset1.data[0].y)
    );    
    ctx.stroke();
  //ctx.fillRect(left, top, width, height)
  }
}


const config = {
    responsive: true,
    plugins:{
      // zoom: {
      //   limits: {
      //     x: 'original',
      //     T: 'original'
      //   },
      //   pan: {
      //     enabled: true,
      //     modifierKey: 'ctrl',
      //     mode: function(eventOutside) {
      //     }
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
      hover: {
        mode: 'nearest',
      },    
      tooltip: {
        callbacks: {
            title: function(context) {
              //navigator.language: en
              // const timeString = new Date(context[0].parsed.x).toLocaleString("tr", {
              //   year: "numeric",
              //   month: "short",
              //   day: "2-digit",
              //   hour: '2-digit',
              //   minute:'2-digit'
              // }) + ", " + context[0].parsed.y.toString() + "°C";
              const timeString = new Date(context[0].parsed.x * 1000).toISOString().slice(11,16) + ", " + context[0].parsed.y.toString() + "°C";
              return timeString
            }
        }
      },
      dragData: {        
        round: 1,
        dragX: true,
        showTooltip: true,
        onDragStart:function (e, datasetIndex, index, value) {
        },
        onDrag: function (e, datasetIndex, index, value) {
            e.target.style.cursor = 'grabbing'
            value.y = Math.round(value.y / stepSizeT) * stepSizeT;
            value.x = Math.round(value.x / 300) * 300;
            console.log("Drag Value: ", value.x, " y-value: ", value.y)
        },
        onDragEnd: function (e, datasetIndex, index, value) {
          // e.target.style.cursor = 'default',
          // console.log(e, datasetIndex, index, value)
    
        },

      },
    },
    scales: {
        x:{
          type: 'linear',
          min: xMinSec,
          max: xMaxSec,
          ticks: {
            callback(v) {
              if (v % 3600 == 0) {
                return new Date(v * 1000).toISOString().slice(11,16)
              } else {
                return "";
              }
            },
            stepSize: 1800,
          },
          grid: {
            drawTicks: true,
          }
        },
        T: {
          beginAtZero: true,
          grid: {
            drawTicks: true,
            color: "rgba(0,0,0, 0.1)",
            tickWidth: 1,
            tickColor: (context) => {
              if (context.tick.value % 5 == 0) {
                return "rgba(1,1,1, 0.3)";
              } else {
                return "rgba(0,0,0,0)";
              }
            },
          },
          max: temperatureMax,
          position: "left",
          font: {
            size: 5,
          },
          ticks: {
            stepSize: stepSizeT,
            autoSkip: false,
            beginAtZero: true,
            color: (context) => {
              if (context.tick.value % 5 == 0) {
                return "rgb(1, 1, 1)";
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

            font: {
              size: 20,
            },
            padding: 20,
          },
        },
    },

};

// function myFunction(originalSet) {
//   const newSet = [];
//   for (let i=0; i < originalSet.length-1; i++) {
//     var idx = i*2;
//     newSet[idx] = {};
//     newSet[idx+1] = {};
//     newSet[idx].y = originalSet[i].y;
//     newSet[idx].x = originalSet[i].x-transitionIntMillisec/2;
//     newSet[idx+1].y = originalSet[i+1].y;
//     newSet[idx+1].x = originalSet[i].x+transitionIntMillisec/2;   
//   }
//   idx = 2 * (originalSet.length-1);
//   newSet[idx] = {};
//   newSet[idx+1] = {};
//   newSet[idx].y = originalSet[originalSet.length-1].y;
//   newSet[idx].x = originalSet[originalSet.length-1].x-transitionIntMillisec/2;
//   newSet[idx+1].y = originalSet[0].y;
//   newSet[idx+1].x = originalSet[originalSet.length-1].x+transitionIntMillisec/2;
//   idx = 2 * originalSet.length;
//   newSet[idx] = {};
//   newSet[idx].y = originalSet[0].y;
//   newSet[idx].x = config.scales.x.min; 
//   newSet[idx+1] = {};
//   newSet[idx+1].y = originalSet[0].y;
//   newSet[idx+1].x = config.scales.x.max;
//   return {data: newSet, type: 'scatter', backgroundColor: "red",}
// }

// const dataset2 = myFunction(dataset1.data);
// console.log(dataset2)

const chartSettings = {
    type: 'scatter',
    data: {
      datasets: [
        dataset1,
        //dataset2
      ]
    },
    options: config,
    plugins: [canvasBackgroundColor]
};

// export var lineOptions = {
//   type: 'scatter',
//   data: {
//     datasets: [
//       {
//         data: data2,
//       }
//     ]
//   },
// };

export default chartSettings
//export default canvasBackgroundColor