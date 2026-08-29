import { createApp } from 'vue';
import { createPinia } from 'pinia';

import './styles/reset.css';
import './styles/fonts.css';
import './styles/colors.css';
import './styles/base.css';

import App from './App.vue';

const pinia = createPinia();
const app = createApp(App);

app.use(pinia);
app.mount('#app');
