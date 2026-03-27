<template>
    <v-row>
      <v-col cols="12" md="2">
        <v-label>{{ this.customLabel }}</v-label>
      </v-col>
      <v-col cols="12" md="1">
        <v-text-field
            :model-value="rangeValue[0]"
            hide-details
            single-line
            type="number"
            variant="outlined"
            density="compact"
            style="width: 80px"
            @change="$set(rangeValue, 0, $event)"
        ></v-text-field>
      </v-col>
      <v-col cols="12" md="8">
        <v-range-slider
            v-model="rangeValue"
            :min="0"
            :max="50"
            :step="0.1"
            class="align-center"
            thumb-label="always"
            thumb-size="20"
            track-fill-color="rgb(47, 133, 90)"
            thumb-color="rgb(47, 133, 90)"
            track-color="rgba(1,1,1,0.3)"
        ></v-range-slider>
      </v-col>
      <v-col cols="12" md="1">
        <v-text-field
            :model-value="rangeValue[1]"
            hide-details
            single-line
            type="number"
            variant="outlined"
            density="compact"
            style="width: 80px"
            @change="$set(rangeValue, 1, $event)"  
        ></v-text-field>
      </v-col>
    </v-row>
    <v-divider thickness="2" color="rgba(1,1,1,1)"></v-divider>
</template>
  
<script>
export default {
data() {
    return {
    rangeValue: [20, 30]
    }
},
props: {
    customLabel: String,
}
}
</script>

<style>
.v-divider{
  margin-left: -15px;
  margin-right: -15px;
  margin-top: 15px;
  margin-bottom: 15px;
}
</style>
