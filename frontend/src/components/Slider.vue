<template>
    <v-range-slider
        v-model="range"
        :max="50"
        :min="0"
        :step="0.1"
        class="align-center"
        :label=this.customLabel
        thumb-label="always"
        thumb-size="20"
        track-fill-color="rgb(47, 133, 90)"
        thumb-color="rgb(47, 133, 90)"
        track-color="rgba(1,1,1,0.3)"
    >
        <template v-slot:prepend>
          <v-text-field
            :model-value="range[0]"
            hide-details
            single-line
            type="number"
            variant="outlined"
            density="compact"
            style="width: 80px"
            @change="$set(range, 0, $event)"
          ></v-text-field>
        </template>
        <template v-slot:append>
          <v-text-field
            :model-value="range[1]"
            hide-details
            single-line
            type="number"
            variant="outlined"
            density="compact"
            style="width: 80px"
            @change="$set(range, 1, $event)"
          ></v-text-field>
        </template>
    </v-range-slider>
</template>

<script>
  export default {
    data: () => ({
      range: [20, 25]
    }),
    props: {
        customLabel: String,
    }
  }
</script>