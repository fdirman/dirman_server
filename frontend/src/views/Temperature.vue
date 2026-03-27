<template>
  <div>
    <v-container>
      <v-expansion-panels>
        <TempPeriod/>
        <TempPeriod/>
      </v-expansion-panels>
    </v-container>
  </div>
</template>

<script>
import TempPeriod from '../components/TempPeriod.vue'

export default {
  components: { TempPeriod },
  data() {
    return {
      items: [    /* Kullanıcı periyod sayısını belirler, ona göre items listesi şekillenir. */
        {title: 'Periyod 1'},
        {title: 'Periyod 2'},
        {title: 'Periyod 3'},
      ],
    }
  }
};
</script>

<style></style>
