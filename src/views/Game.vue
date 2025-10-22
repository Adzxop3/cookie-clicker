<template>
  <div class="container">
    <h1>Cookie Clicker</h1>
    <button class="cookie-button" @click="clickCookie"></button>
    <div class="card">
      <h2>Statistiques</h2>
      <p>Total cookies: {{ stats.totalCookies }}</p>
      <p>Production par minute: {{ stats.moyenneParMinute }}</p>
      <p>Multiplicateur: {{ stats.multiplicateur }}</p>
    </div>
    <div class="card">
      <h2>Améliorations</h2>
      <div v-for="(upgrade, key) in upgrades" :key="key">
        <p>{{ key }} - Niveau: {{ upgrade.niveau || upgrade.quantite }} - Coût: {{ upgrade.cout }} cookies</p>
        <button class="btn" @click="acheterUpgrade(key)">Acheter</button>
      </div>
    </div>
    <div class="card">
      <h2>Classement</h2>
      <ul>
        <li v-for="(player, index) in players" :key="index">
          {{ player.nom }} : {{ player.cookiesTotal }} cookies
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Game',
  computed: {
    stats() {
      return this.$store.getters.statistiquesJeu
    },
    upgrades() {
      return this.$store.state.upgrades
    },
    players() {
      return [
        { nom: 'Adam', cookiesTotal: 1500 },
        { nom: 'Bastien', cookiesTotal: 1200 },
        { nom: 'Yanis', cookiesTotal: 900 }
      ]
    }
  },
  methods: {
    clickCookie() {
      this.$store.commit('AJOUTER_COOKIES', 1)
    },
    acheterUpgrade(type) {
      this.$store.commit('ACHETER_AMELIORATION', { type })
    }
  },
  created() {
    this.$store.dispatch('productionAutomatique')
  }
}
</script>

<style>
body {
  margin: 0;
  padding: 0;
  font-family: Arial, sans-serif;
  background: linear-gradient(135deg, #f0f0f0, #ffffff);
  color: #000000;
}
.container {
  max-width: 800px;
  margin: 40px auto;
  padding: 0 20px;
}
h1, h2 {
  font-weight: normal;
}
.card {
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 20px;
  margin-bottom: 20px;
}
.btn {
  background-color: #4169E1;
  color: #ffffff;
  border: none;
  border-radius: 20px;
  padding: 10px 20px;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.3s;
}
.btn:hover {
  background-color: #3154ad;
}
.cookie-button {
  width: 120px;
  height: 120px;
  border: none;
  border-radius: 50%;
  background: url('../assets/cookie.png') no-repeat center;
  background-size: cover;
  cursor: pointer;
  margin-bottom: 20px;
  transition: transform 0.2s;
}
.cookie-button:hover {
  transform: scale(1.05);
}
</style>
