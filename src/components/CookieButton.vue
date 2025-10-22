<template>
    <button class="cookie-button" @click="clickCookie">Clique-moi !</button>
  </template>

<script>
export default {
  name: 'CookieButton',
  methods: {
    clickCookie () {
      this.$store.commit('AJOUTER_COOKIES', 1)
    }
  }
}
</script>

  <style scoped>
  button {
    font-size: 20px;
    padding: 10px 20px;
  }
  </style>
