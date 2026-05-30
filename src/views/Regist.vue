<template>
  <div class="auth-container">
    <div class="auth-card card">
      <h2>📝 Create New Account</h2>
      
      <form @submit.prevent="handleRegister">
        <div class="form-group">
          <label>Username</label>
          <input 
            type="text" 
            v-model="form.username"
            placeholder="5-10 characters, letters & numbers only"
            @blur="validateUsername"
          />
          <span v-if="errors.username" class="error">{{ errors.username }}</span>
        </div>

        <div class="form-group">
          <label>Password</label>
          <input 
            type="password" 
            v-model="form.password"
            placeholder="Exactly 6 digits"
            @blur="validatePassword"
          />
          <span v-if="errors.password" class="error">{{ errors.password }}</span>
        </div>

        <div class="form-group">
          <label>Confirm Password</label>
          <input 
            type="password" 
            v-model="form.confirmPassword"
            placeholder="Re-enter your password"
            @blur="validateConfirmPassword"
          />
          <span v-if="errors.confirmPassword" class="error">{{ errors.confirmPassword }}</span>
        </div>

        <div class="button-group">
          <button type="submit" class="btn-primary">Register</button>
          <button type="button" @click="resetForm" class="btn-secondary">Reset</button>
        </div>

        <div class="auth-link">
          Already have an account? 
          <router-link to="/login">Login here</router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const form = reactive({
  username: '',
  password: '',
  confirmPassword: ''
})

const errors = reactive({
  username: '',
  password: '',
  confirmPassword: ''
})

const validateUsername = () => {
  const usernameRegex = /^[a-zA-Z0-9]{5,10}$/
  if (!form.username) {
    errors.username = 'Username is required'
  } else if (!usernameRegex.test(form.username)) {
    errors.username = 'Username must be 5-10 characters and contain only letters and numbers'
  } else {
    // Check if username already exists
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    if (users.some(u => u.username === form.username)) {
      errors.username = 'Username already exists'
    } else {
      errors.username = ''
    }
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
  
  // Re-validate confirm password if it has value
  if (form.confirmPassword) {
    validateConfirmPassword()
  }
}

const validateConfirmPassword = () => {
  if (!form.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password'
  } else if (form.password !== form.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match'
  } else {
    errors.confirmPassword = ''
  }
}

const resetForm = () => {
  form.username = ''
  form.password = ''
  form.confirmPassword = ''
  errors.username = ''
  errors.password = ''
  errors.confirmPassword = ''
}

const handleRegister = () => {
  validateUsername()
  validatePassword()
  validateConfirmPassword()
  
  if (errors.username || errors.password || errors.confirmPassword) {
    return
  }
  
  // Save user to localStorage
  const users = JSON.parse(localStorage.getItem('users') || '[]')
  users.push({
    username: form.username,
    password: form.password
  })
  localStorage.setItem('users', JSON.stringify(users))
  
  // Initialize empty schedule list for this user
  const scheduleKey = `scheduleList_${form.username}`
  if (!localStorage.getItem(scheduleKey)) {
    localStorage.setItem(scheduleKey, JSON.stringify([]))
  }
  
  alert('Registration successful! Please login.')
  router.push('/login')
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