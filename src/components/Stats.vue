<template>
    <div class="stats">
      <h2>Statistiques</h2>
      <p>Total cookies: {{ stats.totalCookies }}</p>
      <p>Production par minute: {{ stats.moyenneParMinute }}</p>
      <p>Multiplicateur: {{ stats.multiplicateur }}</p>
    </div>
  </template>

<script>
export default {
  name: 'StatsComp',
  computed: {
    stats () {
      return this.$store.getters.statistiquesJeu
    }
  }
}
</script>

  <style scoped>
  .stats {
    margin-top: 20px;
  }
  </style>
