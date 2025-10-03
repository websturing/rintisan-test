import { createPinia } from 'pinia';
import { createApp } from 'vue';

import naive from "naive-ui";
import App from './App.vue';
import "./assets/main.css";

import router from './router';

const app = createApp(App)

app.use(createPinia())
app.use(naive);
app.use(router)

app.mount('#app')
