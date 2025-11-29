import { createApp } from 'vue';
import App from './App';
import store from './store';
import { createWebHistory, createRouter } from 'vue-router';
import AuthHandler from './components/AuthHandler';
import ImagesList from './components/ImagesList';
import UploadForm from './components/UploadForm';

const routes = [
    {
        path: '/', component: ImagesList
    },
    {
        path: '/oauth2/callback', component: AuthHandler
    },
    {
        path: '/upload', component: UploadForm
    },
]

export const router = createRouter({
    history: createWebHistory(),
    routes,
});

const app = createApp(App)

app.use(router)
app.use(store)
app.mount('#app')
