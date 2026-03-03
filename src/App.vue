<script setup>
import TaskForm from './components/TaskForm.vue'
import TaskList from './components/TaskList.vue'
import { useTaskStore } from './stores/taskStore'

const store = useTaskStore()
</script>

<template>
  <div class="app">
    <main class="container">
      <TaskForm />

      <div class="filters">
        <button 
          :class="{ active: store.filter === 'all' }" 
          @click="store.filter = 'all'"
        >Все</button>
        <button 
          :class="{ active: store.filter === 'active' }" 
          @click="store.filter = 'active'"
        >Активные</button>
        <button 
          :class="{ active: store.filter === 'completed' }" 
          @click="store.filter = 'completed'"
        >Выполненные</button>
      </div>

      <TaskList />
    </main>
  </div>
</template>

<style scoped>


.app {
  display: flex;
  min-height: 100vh; 
  background: #0D0714;

}

.container { 
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  width: 33vw; 
  margin: 0 auto; 
  padding: 2rem; 
}
.filters { margin: 1.5rem 0; display: flex; gap: 1rem; }
.filters button {
  padding: 0.6rem 1.2rem;
  border: 1px solid #3E1671;
  border-radius: 6px;
  color: white;
  cursor: pointer;
  background: #0D0714;
}
.filters button.active { background: #9E78CF; color: white; }
</style>