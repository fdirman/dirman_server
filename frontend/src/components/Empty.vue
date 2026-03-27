<template>
   <v-container>
      <v-toolbar color="blue" dark @click="visible=!visible"> 
        <v-toolbar-title>Primary Kinship Caregiver</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn icon><v-icon >{{visible?'expand_less':'expand_more'}}</v-icon></v-btn>
      </v-toolbar>
      <v-expansion-panel>
        <v-expansion-panel-content :value="visible">
          <div>Item</div>
          <v-card>
            <v-card-text>
             <v-form>
               <v-text-field  label="First Name" required ></v-text-field>
               <v-text-field  label="Middle Name" required ></v-text-field>
               <v-text-field   label="Last Name" required ></v-text-field>
               <v-text-field   label="Primary Street Address" required ></v-text-field>
            </v-form>
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
      </v-expansion-panel>
      Facilisi cras fermentum odio eu feugiat pretium nibh. Arcu non sodales neque sodales ut. Vel o
   </v-container> 
</template>

<script>
export default {
    data () {
    return {
      visible:true,
    }
  }
}
</script>

<style>
.v-expansion-panel__header{
  display:none;
}

.v-toolbar{
  cursor:pointer;
}
</style>