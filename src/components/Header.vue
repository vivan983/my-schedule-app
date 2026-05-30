<template>
  <header class="header">
    <div class="header-container">
      <div class="logo" @click="goToSchedule">
        <h1>📅 Schedule Manager</h1>
      </div>
      
      <nav class="nav-menu">
        <div v-if="!isLoggedIn" class="auth-buttons">
          <button @click="goToLogin" class="nav-btn">Login</button>
          <button @click="goToRegister" class="nav-btn primary">Register</button>
        </div>
        
        <div v-else class="user-info">
          <span class="welcome-msg">👋 Welcome, {{ userStore.currentUser?.username }}</span>
          <button @click="goToSchedule" class="nav-btn">📋 My Schedule</button>
          <button @click="handleLogout" class="nav-btn logout">🚪 Logout</button>
        </div>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore, useAuthStore } from '../store'

const router = useRouter()
const userStore = useUserStore()
const authStore = useAuthStore()

const isLoggedIn = computed(() => {
  return sessionStorage.getItem('loginUser') !== null && userStore.currentUser !== null
})

const goToLogin = () => {
  router.push('/login')
}

const goToRegister = () => {
  router.push('/regist')
}

const goToSchedule = () => {
  if (isLoggedIn.value) {
    router.push('/showSchedule')
  } else {
    router.push('/login')
  }
}

const handleLogout = () => {
  // Clear user data in Pinia
  userStore.clearUser()
  // Clear auth state
  authStore.logout()
  // Jump to login page
  router.push('/login')
}
</script>

<style scoped>
.header {
  background: white;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.header-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  cursor: pointer;
}

.logo h1 {
  font-size: 1.5rem;
  background: linear-gradient(135deg,#0014aa 0%, #0a02b1 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.nav-menu {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.nav-btn {
  padding: 8px 16px;
  background: #f0f0f0;
  color: #333;
  border-radius: 8px;
  font-size: 14px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
}

.nav-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.nav-btn.primary {
  background: linear-gradient(135deg, #0014aa 0%, #0a02b1 100%);
  color: white;
}

.nav-btn.logout {
  background: #dc3545;
  color: white;
}

.user-info {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.welcome-msg {
  font-weight: 500;
  color: #667eea;
}

.auth-buttons {
  display: flex;
  gap: 1rem;
}

@media (max-width: 768px) {
  .header-container {
    flex-direction: column;
    gap: 1rem;
  }
  
  .logo h1 {
    font-size: 1.2rem;
  }
  
  .nav-menu {
    width: 100%;
    justify-content: center;
  }
  
  .user-info {
    flex-wrap: wrap;
    justify-content: center;
  }
}
</style>