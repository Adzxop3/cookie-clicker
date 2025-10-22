<template>
    <div class="ranking">
      <h2>Classement</h2>
      <ul>
        <li v-for="(player, index) in players" :key="index">
          {{ player.nom }} : {{ player.cookiesTotal }} cookies
        </li>
      </ul>
    </div>
  </template>

<script>
export default {
  name: 'RankingComp',
  computed: {
    players () {
      return [
        { nom: 'Adam', cookiesTotal: 1500 },
        { nom: 'Bastien', cookiesTotal: 1200 },
        { nom: 'Yanis', cookiesTotal: 900 }
      ]
    }
  }
}
</script>

  <style scoped>
  .ranking {
    margin-top: 20px;
  }
  </style>
