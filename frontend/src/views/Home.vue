<!-- <template>
    <v-btn
        @click="this.sendMessage('Hello World !!!')"
        color="black"
        width="500"
        style="margin-left: 500px; margin-top: 50px;"
    >Hello
    </v-btn>
</template>

<script>
export default {
    data: function() {
    return {
      connection: null,
    }
  },
  async mounted() {
    console.log('Starting Connection to Websocket Server')
    this.connection = new WebSocket("wss://echo.websocket.org")

    this.connection.onopen = function(event) {
      console.log(event)
      console.log("Successfully connected to the echo WebSocket Server")
    }

    // Whenever the websocket connection receives a message
    this.connection.onmessage = function(event) {
      console.log(event)
    }
  },

  methods: {
    sendMessage: function(message) {
      console.log(this.connection);
      this.connection.send(message);
    }
  }
}
</script> -->
<template>
  <div class="container">
    <p>Welcome!</p>
  </div>
</template>


<script>
export default {
  
}
</script>

<style scoped>
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  font-size: 3rem;
  font-weight: bold;
}
</style>