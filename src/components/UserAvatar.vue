<template>
    <div class="avatar">
      {{ firstLetter }}
    </div>
  </template>
  
  <script>
  export default {
    name: 'UserAvatar',
    computed: {
      user() {
        return this.$store.state.user
      },
      firstLetter() {
        if (!this.user || !this.user.nom) return ''
        return this.user.nom.charAt(0).toUpperCase()
      }
    }
  }
  </script>
  
  <style scoped>
  .avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: #41e; 
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    text-transform: uppercase;
    cursor: pointer;
  }
  </style>
  