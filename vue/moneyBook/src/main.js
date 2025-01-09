import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { Button, Form, Field, CellGroup, Tabbar, TabbarItem, Icon, Popup, DatePicker, PullRefresh, List, Cell, ConfigProvider, NumberKeyboard, NavBar } from 'vant';
import 'vant/lib/index.css';
import 'lib-flexible/flexible.js'
import router from '@/router';


const app = createApp(App)
app.use(Form);
app.use(Field);
app.use(CellGroup);
app.use(Button)
app.use(router)
app.use(Tabbar)
app.use(TabbarItem)
app.use(Icon)
app.use(Popup)
app.use(DatePicker)
app.use(PullRefresh)
app.use(List)
app.use(Cell)
app.use(ConfigProvider)
app.use(NumberKeyboard)
app.use(NavBar)


app.mount('#app')
