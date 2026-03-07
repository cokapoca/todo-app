<script setup>
import { ref } from 'vue'
import { useTaskStore } from '../stores/taskStore'

// REVIEW: Сейчас форма захардкожена (один инпут, один placeholder, одна кнопка). Сделай компонент динамичным через props:
// — placeholder (например "Add a new task") — чтобы переиспользовать форму в других экранах с другим текстом
// — submitLabel — подпись кнопки отправки (и/или alt для иконки)
// — showDescription: boolean — показывать ли поле описания (textarea)
// — размер/стиль через props или класс-модификатор (compact, fullWidth), чтобы не дублировать разметку
// Тогда родитель передаёт нужные значения, а форма остаётся переиспользуемой и тестируемой без стора (можно передать @submit коллбек).

const store = useTaskStore()
const title = ref('')
const description = ref('')
// REVIEW: description есть в скрипте, но в шаблоне нет поля — либо добавь textarea (и prop showDescription), либо не передавай description в addTask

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
    <!-- REVIEW: Если иконки в src/components/icons — в dev путь может работать, но при сборке Vite не подхватывает сырые пути из src; в dist попадают только импортированные ассеты. Импортируй в скрипте: import iconPlus from '@/components/icons/plus.png' и используй :src="iconPlus". -->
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
  /* REVIEW: Опечатка — должно быть 1rem (без пробела), иначе свойство может не сработать */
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