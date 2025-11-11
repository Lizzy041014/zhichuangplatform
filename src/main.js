// // import './assets/main.css'
//
// import { createApp } from 'vue'
// import { createPinia } from 'pinia'
// import ElementPlus from 'element-plus'
// import 'element-plus/dist/index.css'
// import * as echarts from 'echarts'
//
// import App from './App.vue'
// import router from './router'
//
// const app = createApp(App)
// app.use(ElementPlus)
// app.use(createPinia())
// app.use(router)
//
// app.mount('#app')


import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as echarts from 'echarts'
import App from './App.vue'
import router from './router'
import * as XLSX from 'xlsx';

const app = createApp(App)
// 添加 xlsx 作为全局属性
app.config.globalProperties.$xlsx = XLSX;
app.use(ElementPlus)
app.use(createPinia())
app.use(router)

// 确保 ECharts 全局可用
app.config.globalProperties.$echarts = echarts

app.mount('#app')