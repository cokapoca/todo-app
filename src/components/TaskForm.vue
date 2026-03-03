<script setup>
import { ref } from 'vue'
import { useTaskStore } from '../stores/taskStore'

const store = useTaskStore()
const title = ref('')
const description = ref('')

const submit = () => {
  if (!title.value.trim()) return
  store.addTask({ title: title.value, description: description.value })
  title.value = ''
  description.value = ''
}
</script>

<template>
  <form class="task-form" @submit.prevent="submit">
    <input 
      v-model="title"
      placeholder="Add a new task"
      required
    />
    
    <button type="submit" class="add-btn"><img src="/src/components/icons/plus.png" alt="добавить" width="22" height="22"></button>
  </form>
</template>

<style scoped>
.task-form {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 33vw;
  background: rgba(255, 255, 255, 0);
  padding: 1 rem;
  border-radius: 20px;
  
  gap: 0.5rem;
}
input, textarea {
  color: white;
  padding: 0.8rem;
  width: 100vw;
  border: 1px solid #3E1671;
  border-radius: 10px;
  background: none;
}
button {
  background: #9E78CF;
  color: white;
  padding: 0.5rem;
  border: none;
  border-radius: 10px;
  cursor: pointer;
}
</style>