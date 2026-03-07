import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { faker } from '@faker-js/faker'

// REVIEW: В JS нет enum (в отличие от TypeScript). Можно завести обычный объект (не freeze) как справочник статичных значений фильтра — средство для получения констант (например Filter.ALL, .ACTIVE, .COMPLETED) вместо «магических» строк в коде.

export const useTaskStore = defineStore('tasks', () => {
  const tasks = ref([])

  // Загрузка из localStorage
  const loadTasks = () => {
    // REVIEW: Оберни в try/catch — localStorage может быть отключён или данные битые (JSON.parse выбросит)
    const saved = localStorage.getItem('tasks')
    if (saved) {
      tasks.value = JSON.parse(saved)
    } else {
      // Начальные тестовые задачи
      tasks.value = Array.from({ length: 6 }, (_, i) => ({
        // REVIEW: id должен быть уникальным; Date.now() для этого не подходит (коллизии в одной миллисекунде, в разных вкладках). Рекомендуется crypto.randomUUID().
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
    // REVIEW: try/catch — при переполнении или отключённом localStorage приложение не должно падать
    localStorage.setItem('tasks', JSON.stringify(tasks.value))
  }

  // Добавление
  const addTask = ({ title, description }) => {
    tasks.value.push({
      // REVIEW: id должен быть уникальным; Date.now() не подходит (коллизии при быстрых кликах, в разных вкладках). Рекомендуется crypto.randomUUID().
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
  // REVIEW: Хорошая практика — не мутировать объект (task.done = ...), а заменять элемент в массиве через map.
  // Почему: 1) Предсказуемость — всегда новый объект, проще отлаживать и тестировать. 2) Vue и инструменты (DevTools) лучше отслеживают изменения по новой ссылке. 3) Нет риска случайно изменить один и тот же объект в нескольких местах. 4) Удобно делать отмену/повтор и логирование. Вариант: tasks.value = tasks.value.map(t => t.id === id ? { ...t, done: !t.done } : t)
  const toggleDone = (id) => {
    const task = tasks.value.find(t => t.id === id)
    if (task) {
      task.done = !task.done
      saveTasks()
    }
  }

  // Обновление задачи
  // REVIEW: То же — не мутировать task, а заменить через map: tasks.value = tasks.value.map(...)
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
  // REVIEW: Лучше не мутировать filter из шаблона, а завести экшен setFilter(value) и вызывать его из App.vue.
  const filter = ref('all')

  const filteredTasks = computed(() => {
    if (filter.value === 'active') return tasks.value.filter(t => !t.done)
    if (filter.value === 'completed') return tasks.value.filter(t => t.done)
    return tasks.value
  })

  // REVIEW: Не вызывай loadTasks() здесь — при создании стора это неочевидно (тесты, SSR). Лучше в App.vue в onMounted: store.loadTasks() — верхний слой приложения, как и TaskList.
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



