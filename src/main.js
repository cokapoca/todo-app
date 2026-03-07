import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

const app = createApp(App)
app.use(createPinia())
// REVIEW: Инициализацию loadTasks лучше делать не здесь и не в сторе при создании, а в App.vue (верхний слой приложения): в onMounted вызвать store.loadTasks(). Так точка входа остаётся только за монтированием, а загрузка данных — на уровне корневого компонента, рядом с TaskList и остальной логикой.
app.mount('#app')