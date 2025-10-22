<template>
    <div class="upgrades">
      <h2>Améliorations</h2>
      <div v-for="(upgrade, key) in upgrades" :key="key">
        <p>
          {{ key }} - Niveau: {{ upgrade.niveau || upgrade.quantite }} - Coût: {{ upgrade.cout }} cookies
        </p>
        <button class="upgrade-btn" @click="acheterUpgrade(key)">Acheter</button>
      </div>
    </div>
  </template>

<script>
export default {
  name: 'UpgradesComp',
  computed: {
    upgrades () {
      return this.$store.state.upgrades
    }
  },
  methods: {
    acheterUpgrade (type) {
      this.$store.commit('ACHETER_AMELIORATION', { type })
    }
  }
}
</script>

  <style scoped>
  .upgrades {
    margin-top: 20px;
  }
  </style>
