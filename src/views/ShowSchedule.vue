<template>
  <div class="schedule-container">
    <div class="schedule-card card">
      <h2>📋 My Schedule List</h2>
      
      <!-- Add Schedule Form -->
      <div class="add-schedule">
        <h3>➕ Add New Schedule</h3>
        <div class="add-form">
          <input 
            type="text" 
            v-model="newSchedule.content"
            placeholder="Enter schedule content"
            @keyup.enter="addSchedule"
          />
          <select v-model="newSchedule.status">
            <option value="pending">⏳ Pending</option>
            <option value="completed">✅ Completed</option>
          </select>
          <button @click="addSchedule" class="btn-primary">Add</button>
        </div>
      </div>

      <!-- Schedule Table -->
      <div class="schedule-table" v-if="scheduleList.length > 0">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Content</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in scheduleList" :key="item.id">
              <td>{{ index + 1 }}</td>
              <td :class="{ completed: item.status === 'completed' }">
                <span v-if="editingId !== item.id">{{ item.content }}</span>
                <input 
                  v-else 
                  v-model="editForm.content"
                  type="text"
                  @keyup.enter="saveEdit"
                />
              </td>
              <td>
                <button 
                  @click="toggleStatus(item.id)"
                  :class="item.status === 'completed' ? 'btn-success' : 'btn-warning'"
                  class="status-btn"
                >
                  {{ item.status === 'completed' ? '✅ Completed' : '⏳ Pending' }}
                </button>
              </td>
              <td class="action-buttons">
                <template v-if="editingId !== item.id">
                  <button @click="startEdit(item)" class="btn-edit">✏️ Edit</button>
                  <button @click="deleteSchedule(item.id)" class="btn-danger">🗑️ Delete</button>
                </template>
                <template v-else>
                  <button @click="saveEdit" class="btn-success">💾 Save</button>
                  <button @click="cancelEdit" class="btn-secondary">❌ Cancel</button>
                </template>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <div v-else class="empty-state">
        <p>📭 No schedules yet. Add your first schedule above!</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useUserStore } from '../store'
import { useRouter } from 'vue-router'

const userStore = useUserStore()
const router = useRouter()

const newSchedule = ref({
  content: '',
  status: 'pending'
})

const editingId = ref(null)
const editForm = ref({
  content: ''
})

const scheduleList = computed(() => userStore.scheduleList)

// Check login status
onMounted(() => {
  const isLoggedIn = sessionStorage.getItem('loginUser') !== null
  if (!isLoggedIn) {
    router.push('/login')
    return
  }
  
  // Load schedule data
  userStore.loadSchedule()
})

const addSchedule = () => {
  if (!newSchedule.value.content.trim()) {
    alert('Please enter schedule content')
    return
  }
  
  userStore.addSchedule({
    content: newSchedule.value.content,
    status: newSchedule.value.status
  })
  
  newSchedule.value.content = ''
  newSchedule.value.status = 'pending'
}

const startEdit = (schedule) => {
  editingId.value = schedule.id
  editForm.value.content = schedule.content
}

const saveEdit = () => {
  if (!editForm.value.content.trim()) {
    alert('Content cannot be empty')
    return
  }
  
  userStore.updateSchedule(editingId.value, {
    content: editForm.value.content
  })
  
  editingId.value = null
  editForm.value.content = ''
}

const cancelEdit = () => {
  editingId.value = null
  editForm.value.content = ''
}

const deleteSchedule = (id) => {
  if (confirm('Are you sure you want to delete this schedule?')) {
    userStore.deleteSchedule(id)
  }
}

const toggleStatus = (id) => {
  userStore.toggleStatus(id)
}
</script>

<style scoped>
.schedule-container {
  min-height: 80vh;
}

.schedule-card h2 {
  margin-bottom: 2rem;
  color: #333;
  text-align: center;
}

.add-schedule {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 12px;
  margin-bottom: 2rem;
}

.add-schedule h3 {
  margin-bottom: 1rem;
  color: #555;
}

.add-form {
  display: flex;
  gap: 1rem;
}

.add-form input {
  flex: 2;
}

.add-form select {
  flex: 1;
}

.add-form button {
  flex: 0.5;
}

.schedule-table {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 12px;
  overflow: hidden;
}

th, td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid #e0e0e0;
}

th {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-weight: 600;
}

tr:hover {
  background: #f8f9fa;
}

.completed {
  text-decoration: line-through;
  color: #999;
}

.action-buttons {
  display: flex;
  gap: 0.5rem;
}

.status-btn {
  padding: 5px 12px;
  font-size: 12px;
}

.btn-edit {
  background: #17a2b8;
  color: white;
  padding: 5px 12px;
  font-size: 12px;
}

.btn-success {
  background: #28a745;
  color: white;
  padding: 5px 12px;
  font-size: 12px;
}

.btn-warning {
  background: #ffc107;
  color: #333;
  padding: 5px 12px;
  font-size: 12px;
}

.empty-state {
  text-align: center;
  padding: 3rem;
  background: #f8f9fa;
  border-radius: 12px;
  color: #999;
}

@media (max-width: 768px) {
  .add-form {
    flex-direction: column;
  }
  
  .action-buttons {
    flex-direction: column;
  }
  
  th, td {
    padding: 0.5rem;
    font-size: 12px;
  }
}
</style>