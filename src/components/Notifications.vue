<template>
    <div class="notifications" v-if="message">
      <p>{{ message }}</p>
    </div>
  </template>

<script>
export default {
  name: 'NotificationsComp',
  data () {
    return {
      message: ''
    }
  },
  methods: {
    showNotification (msg) {
      this.message = msg
      setTimeout(() => {
        this.message = ''
      }, 3000)
    }
  }
}
</script>

  <style scoped>
  .notifications {
    background: #dff0d8;
    padding: 10px;
    margin: 10px 0;
    border: 1px solid #d0e9c6;
  }
  </style>
