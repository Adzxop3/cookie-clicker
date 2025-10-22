<template>
    <nav class="navbar">
      <h1 class="app-title">Cookie Clicker</h1>
      <UserAvatar />
    </nav>
  </template>
  
  <script>
  import UserAvatar from '@/components/UserAvatar.vue'
  
  export default {
    name: 'Navbar',
    components: { UserAvatar }
  }
  </script>
  
  <style scoped>
  .navbar {
    background-color: #282828;
    padding: 10px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .app-title {
    color: #fff;
    font-size: 20px;
  }
  </style>
  