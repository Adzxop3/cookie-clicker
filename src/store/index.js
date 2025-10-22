import { createStore } from 'vuex'

const store = createStore({
  state: {
    cookies: 0,
    productionAuto: 0,
    user: { nom: '', role: 'Joueur', cookiesTotal: 0 },
    upgrades: {
      multiplicateur: { niveau: 1, cout: 50 },
      machines: { quantite: 0, cout: 100, productionParMachine: 1 }
    },
    achievements: []
  },
  mutations: {
    AJOUTER_COOKIES (state, quantite) {
      const gain = quantite * state.upgrades.multiplicateur.niveau
      state.cookies += gain
      state.user.cookiesTotal += gain
    },
    ACHETER_AMELIORATION (state, { type }) {
      const upgrade = state.upgrades[type]
      if (state.cookies >= upgrade.cout) {
        state.cookies -= upgrade.cout
        if (type === 'multiplicateur') {
          upgrade.niveau++
          upgrade.cout = Math.floor(upgrade.cout * 1.5)
        } else if (type === 'machines') {
          upgrade.quantite++
          state.productionAuto += upgrade.productionParMachine
          upgrade.cout = Math.floor(upgrade.cout * 1.2)
        }
      }
    },
    SET_USER (state, userData) {
      state.user = userData
    },
    ENREGISTRER_ACHIEVEMENT (state, achievement) {
      if (!state.achievements.includes(achievement)) {
        state.achievements.push(achievement)
      }
    },
    RESET_JEU (state) {
      state.cookies = 0
      state.productionAuto = 0
      state.upgrades = {
        multiplicateur: { niveau: 1, cout: 50 },
        machines: { quantite: 0, cout: 100, productionParMachine: 1 }
      }
      state.achievements = []
    }
  },
  actions: {
    productionAutomatique ({ commit, state }) {
      setInterval(() => {
        commit('AJOUTER_COOKIES', state.productionAuto)
      }, 1000)
    },
    sauvegarderPartie ({ state }) {
      localStorage.setItem('cookieClicker', JSON.stringify(state))
    },
    chargerPartie ({ commit }) {
      const sauvegarde = localStorage.getItem('cookieClicker')
      if (sauvegarde) {
        const stateSauvegarde = JSON.parse(sauvegarde)
        commit('SET_USER', stateSauvegarde.user)
      }
    }
  },
  getters: {
    statistiquesJeu (state) {
      return {
        totalCookies: state.cookies,
        moyenneParMinute: state.productionAuto * 60,
        multiplicateur: state.upgrades.multiplicateur.niveau
      }
    }
  }
})

export default store
