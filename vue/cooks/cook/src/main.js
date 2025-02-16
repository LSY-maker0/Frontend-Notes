import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { Button } from 'vant';
import 'vant/lib/index.css';
import 'lib-flexible/flexible.js'
import router from "@/router"
import { Tabbar, TabbarItem, Icon, NavBar, Uploader, Progress, Popup, Loading, Field, Form, CellGroup } from 'vant';

const app = createApp(App)

app.use(router)
app.use(Button);
app.use(Tabbar);
app.use(TabbarItem);
app.use(Icon);
app.use(NavBar);
app.use(Uploader);
app.use(Progress);
app.use(Popup);
app.use(Loading);
app.use(Field);
app.use(Form);
app.use(CellGroup);

app.mount('#app')
