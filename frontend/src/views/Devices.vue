<template>
  <v-container>
    <v-toolbar color="blue" dark @click="visible=!visible"> 
        <v-toolbar-title>Periyod 1</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn 
          icon
        >
          <v-icon v-if="visible">mdi-chevron-double-right</v-icon>
          <v-icon v-else>mdi-chevron-double-left</v-icon>
        </v-btn>
      </v-toolbar>
      <v-card :value="visible">
        <v-text-field  label="First Name" required ></v-text-field>
        <v-text-field  label="Middle Name" required ></v-text-field>
        <v-text-field   label="Last Name" required ></v-text-field>
      </v-card>

  </v-container>
</template>

<script>
import Empty from '../components/Empty.vue'
export default {
  components: {Empty},
  data() {
    return {
      visible: true,
    }
  }
}
</script>
