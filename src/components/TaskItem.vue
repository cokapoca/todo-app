<script setup>
import { ref } from 'vue'
import { useTaskStore } from '../stores/taskStore'

const props = defineProps(['task'])
const store = useTaskStore()

const editing = ref(false)
const editTitle = ref(props.task.title)
const editDesc = ref(props.task.description || '')
// REVIEW: editTitle/editDesc задаются один раз при монтировании. Если props.task сменится (другая задача, обновление из стора), поля не обновятся. Добавь watch на props.task с immediate: true и внутри задавай editTitle.value = t.title, editDesc.value = t.description || ''

const save = () => {
  store.updateTask(props.task.id, {
    title: editTitle.value,
    description: editDesc.value
  })
  editing.value = false
}
</script>

<template>
  <div class="task-item" :class="{ done: task.done }">
    

    <div v-if="!editing" class="content">
      <h3>{{ task.title }}</h3>
      <p v-if="task.description">{{ task.description }}</p>
      <small>Создано: {{ new Date(task.createdAt).toLocaleDateString('ru-RU') }}</small>
    </div>

    <div v-else class="edit-form">
      <input v-model="editTitle" />
      <textarea v-model="editDesc" rows="2"></textarea>
      <div class="actions">
        <button @click="save">Сохранить</button>
        <button @click="editing = false">Отмена</button>
      </div>
    </div>

    <div class="actions">
      <!-- REVIEW: Лучше подпись по-русски для единообразия: "Редактировать" -->
      <button v-if="!editing" @click="editing = true">edit</button>

      <!-- REVIEW: Иконки — см. TaskForm: нужна папка assets/icons и импорт. Alt должен быть разный: "Отметить выполненной" -->
      <button 
        type="button"
        class="toggle-btn"
        :class="{ 'is-done': task.done }"
        @click="store.toggleDone(task.id)"
      >
        <img src="/src/components/icons/done.png" alt="Отметить выполненной" width="22" height="22">
      </button>

      <!-- REVIEW: Alt для кнопки удаления: "Удалить" -->
      <button class="delete" @click="store.deleteTask(task.id)"><img src="/src/components/icons/delete.png" alt="Удалить" width="22" height="22"></button>
    </div>
  </div>
</template>

<style scoped>
.task-item {
  background: #15101C;
  padding: 1rem;
  margin-bottom: 1rem;
  border-radius: 8px;
  box-shadow: 0 1px 5px rgba(0,0,0,0.1);
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}
.task-item.done .content { opacity: 0.7; text-decoration: line-through; }
.content { flex: 1; }
h3 { 
  margin: 0 0 0.5rem 0; 
  color: #9E78CF;
}
p { margin: 0.3rem 0; color: #555; }
small { color: #999; font-size: 0.85rem; }


.actions button {
  background: none;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 0.2rem 0.6rem;
  color: #3E1671;
}

.delete { color: #e74c3c; }
.edit-form input, .edit-form textarea {
  width: 100%;
  background: #0D0714;
  color: white;
  margin-bottom: 0.5rem;
  padding: 0.6rem;
}
</style>