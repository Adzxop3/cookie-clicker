<template>
  <div class="container login-container">
    <h2>Connexion</h2>
    <form @submit.prevent="login" class="login-form">
      <input class="login-input" type="text" v-model="username" placeholder="Nom d'utilisateur" required>
      <select class="login-input" v-model="role">
        <option value="Joueur">Joueur</option>
        <option value="Admin">Admin</option>
      </select>
      <button class="btn" type="submit">Se connecter</button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'Login',
  data() {
    return {
      username: '',
      role: 'Joueur'
    }
  },
  methods: {
    login() {
      this.$store.commit('SET_USER', {
        nom: this.username,
        role: this.role,
        cookiesTotal: 0
      })
      this.$router.push('/game')
    }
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
.login-container {
  max-width: 400px;
  margin-top: 80px;
}
h2 {
  font-weight: normal;
}
.login-form {
  display: flex;
  flex-direction: column;
}
.login-input {
  margin-bottom: 15px;
  padding: 12px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 14px;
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
</style>
