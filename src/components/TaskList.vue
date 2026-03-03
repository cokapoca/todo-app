<script setup>
import { useTaskStore } from '../stores/taskStore'
import TaskItem from './TaskItem.vue'

const store = useTaskStore()
</script>

<template>
  <div class="task-list">
    <TaskItem 
      v-for="task in store.filteredTasks" 
      :key="task.id" 
      :task="task" 
    />
    <p v-if="!store.filteredTasks.length" class="empty">
      Нет задач в этой категории
    </p>
  </div>
</template>

<style scoped>
.empty { text-align: center; color: #999; padding: 2rem; }
</style>