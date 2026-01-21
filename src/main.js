import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import {onAuthstatechanged} from 'firebase/auth';
import{auth}from './firebase/config';
let app;
onAuthstatechanged(auth,()=>{


if(!app){
const app = createApp(App)

app.use(router)

app.mount('#app')
}
})
