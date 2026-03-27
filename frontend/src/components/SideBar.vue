<template>
  <v-card>
    <v-layout>
      <v-navigation-drawer
        v-model="drawer"
        :rail="rail"
        permanent
        color="rgba(47, 133, 90, 0.7)"
      >
        <v-btn
          variant="text"
          icon
          @click.stop="rail = !rail"
        >
          <v-icon v-if="rail">mdi-chevron-double-right</v-icon>
          <v-icon v-else>mdi-chevron-double-left</v-icon>
        </v-btn>
        <v-list-item
          prepend-avatar="https://randomuser.me/api/portraits/lego/7.jpg"
          title="Fatma Dirman"
          to="/kayitlar"
          nav
        ></v-list-item>
        <v-list-item
          prepend-icon="mdi-login"
          title="Giriş Yap"
          value="login"
          :to="'/login'"         
        ></v-list-item>
        <v-divider></v-divider>
        <v-list density="compact" nav>
          <v-list-item v-for="(item, index) in items"
            :key="index"
            v-bind:to="item.route"
            :prepend-icon="item.icon"
            :title="item.title"
          >
          </v-list-item>
        </v-list>
      </v-navigation-drawer>

      <v-main style="height: 1100px">
        <router-view></router-view>
      </v-main>

    </v-layout>
  </v-card>
</template>


<script>

export default {
  data () {
    return {
      drawer: true,
      items: [
        { title: 'Anasayfa', icon: 'mdi-home', route: '/'},
        { title: 'Sensör Değerleri', icon: 'mdi-water-thermometer', route: '/sensor'},
        { title: 'Ayarlar', icon: 'mdi-cog', route: '/ayarlar'},
        { title: 'Grafikler', icon: 'mdi-chart-bar', route: '/grafik'},
        { title: 'Bağlı Cihazlar', icon: 'mdi-connection', route: '/cihazlar'},
        { title: 'Kayıtlar', icon: 'mdi-sd', route: '/kayitlar'},
        { title: 'Hakkında', icon: 'mdi-information', route: '/about'},

      ],
      rail: true,
    }
  },

}
</script>