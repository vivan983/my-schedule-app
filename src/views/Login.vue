<template>
  <div class="auth-container">
    <div class="auth-card card">
      <h2>🔐 Login to Your Account</h2>
      
      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label>Username</label>
          <input 
            type="text" 
            v-model="form.username"
            placeholder="Enter your username (5-10 characters, letters & numbers only)"
            @blur="validateUsername"
          />
          <span v-if="errors.username" class="error">{{ errors.username }}</span>
        </div>

        <div class="form-group">
          <label>Password</label>
          <input 
            type="password" 
            v-model="form.password"
            placeholder="Enter 6-digit password"
            @blur="validatePassword"
          />
          <span v-if="errors.password" class="error">{{ errors.password }}</span>
        </div>

        <div class="button-group">
          <button type="submit" class="btn-primary">Login</button>
          <button type="button" @click="resetForm" class="btn-secondary">Reset</button>
        </div>

        <div class="auth-link">
          Don't have an account? 
          <router-link to="/regist">Register here</router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore, useAuthStore } from '../store'

const router = useRouter()
const userStore = useUserStore()
const authStore = useAuthStore()

const form = reactive({
  username: '',
  password: ''
})

const errors = reactive({
  username: '',
  password: ''
})

const validateUsername = () => {
  const usernameRegex = /^[a-zA-Z0-9]{5,10}$/
  if (!form.username) {
    errors.username = 'Username is required'
  } else if (!usernameRegex.test(form.username)) {
    errors.username = 'Username must be 5-10 characters and contain only letters and numbers'
  } else {
    errors.username = ''
  }
}

const validatePassword = () => {
  const passwordRegex = /^\d{6}$/
  if (!form.password) {
    errors.password = 'Password is required'
  } else if (!passwordRegex.test(form.password)) {
    errors.password = 'Password must be exactly 6 digits'
  } else {
    errors.password = ''
  }
}

const resetForm = () => {
  form.username = ''
  form.password = ''
  errors.username = ''
  errors.password = ''
}

const handleLogin = async () => {
  validateUsername()
  validatePassword()
  
  if (errors.username || errors.password) {
    return
  }
  
  // Get users from localStorage
  const users = JSON.parse(localStorage.getItem('users') || '[]')
  const user = users.find(u => u.username === form.username && u.password === form.password)
  
  if (user) {
    // Save login status to sessionStorage
    sessionStorage.setItem('loginUser', user.username)
    
    // Save user to Pinia
    userStore.setUser(user)
    authStore.login()
    
    // Jump to schedule management page
    router.push('/showSchedule')
  } else {
    alert('Invalid username or password!')
  }
}
</script>

<style scoped>
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
}

.auth-card {
  max-width: 450px;
  width: 100%;
}

.auth-card h2 {
  text-align: center;
  margin-bottom: 2rem;
  color: #333;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #555;
}

.button-group {
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
}

.button-group button {
  flex: 1;
}

.auth-link {
  text-align: center;
  margin-top: 1.5rem;
  color: #666;
}

.auth-link a {
  color: #667eea;
  text-decoration: none;
  font-weight: 500;
}

.auth-link a:hover {
  text-decoration: underline;
}

.error {
  color: #dc3545;
  font-size: 12px;
  margin-top: 5px;
  display: block;
}
</style>