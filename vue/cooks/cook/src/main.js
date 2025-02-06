import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { Button } from 'vant';
import 'vant/lib/index.css';
import 'lib-flexible/flexible.js'
import router from "@/router"
import { Tabbar, TabbarItem } from 'vant';

const app = createApp(App)

app.use(router)
app.use(Button);
app.use(Tabbar);
app.use(TabbarItem);


app.mount('#app')
