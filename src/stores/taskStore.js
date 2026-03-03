import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { faker } from '@faker-js/faker'

export const useTaskStore = defineStore('tasks', () => {
  const tasks = ref([])

  // Загрузка из localStorage
  const loadTasks = () => {
    const saved = localStorage.getItem('tasks')
    if (saved) {
      tasks.value = JSON.parse(saved)
    } else {
      // Начальные тестовые задачи
      tasks.value = Array.from({ length: 6 }, (_, i) => ({
        id: Date.now() + i,
        title: faker.hacker.phrase().replace(/^./, str => str.toUpperCase()),
        description: faker.lorem.sentence(),
        done: faker.datatype.boolean(),
        createdAt: faker.date.recent({ days: 30 }).toISOString()
      }))
      saveTasks()
    }
  }

  // Сохранение
  const saveTasks = () => {
    localStorage.setItem('tasks', JSON.stringify(tasks.value))
  }

  // Добавление
  const addTask = ({ title, description }) => {
    tasks.value.push({
      id: Date.now(),
      title: title.trim(),
      description: description?.trim() || '',
      done: false,
      createdAt: new Date().toISOString()
    })
    saveTasks()
  }

  // Удаление
  const deleteTask = (id) => {
    tasks.value = tasks.value.filter(t => t.id !== id)
    saveTasks()
  }

  // Переключение статуса
  const toggleDone = (id) => {
    const task = tasks.value.find(t => t.id === id)
    if (task) {
      task.done = !task.done
      saveTasks()
    }
  }

  // Обновление задачи
  const updateTask = (id, { title, description, done }) => {
    const task = tasks.value.find(t => t.id === id)
    if (task) {
      if (title !== undefined) task.title = title.trim()
      if (description !== undefined) task.description = description.trim()
      if (done !== undefined) task.done = done
      saveTasks()
    }
  }

  // Фильтр
  const filter = ref('all')

  const filteredTasks = computed(() => {
    if (filter.value === 'active')   return tasks.value.filter(t => !t.done)
    if (filter.value === 'completed') return tasks.value.filter(t => t.done)
    return tasks.value
  })

  // Запуск
  loadTasks()

  return {
    tasks,
    filteredTasks,
    filter,
    addTask,
    deleteTask,
    toggleDone,
    updateTask
  }
})



  