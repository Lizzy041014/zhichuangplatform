<template>
  <div ref="chart" style="width: 800px; height: 500px;margin-top:100px;"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import * as echarts from 'echarts';
import { getUsersByRoleId } from '../../../api/admin/users';
import {getByPIdTotle} from "../../../api/admin/courses";

const chart = ref(null);
let myChart = null;
// 定义课程方向ID与名称的映射（假设你有这些信息）
const courseDirectionMapping = {
  1: '程序设计语言',
  2: '计算机基础',
  3: '算法设计',
  4:"计算机系统",
  5:"大数据",
  6:"人工智能",
  7:"数据库",
  8:"Web技术",
  9:"网络与安全",
  10:"软件工程",
  11:"电子信息",
  12:"云计算",
  13:"虚拟仿真",
  14:"物联网",
};


onMounted(() => {
  initChart();
});
const fetchData = async () => {
  const data = [];

  // 获取每个课程方向下的子类数量
  for (const directionId of Object.keys(courseDirectionMapping)) {
    try {
      const res = await getByPIdTotle(Number(directionId));
      console.log(res.data);
      data.push({
        value: res.data,
        name: courseDirectionMapping[directionId]
      });
    } catch (error) {
      console.error(`Failed to fetch data for direction ID ${directionId}:`, error);
    }
  }

  return data;
};


const initChart = async () => {
  // 初始化ECharts实例
  myChart = echarts.init(chart.value);

  // 获取数据
  const data = await fetchData();
  // 设置图表的主题颜色
  const themeColors = ['#FF6F61', '#6B5B95', '#88B04B', '#F7CAC9', '#92A8D1','#b8e1be',"#a9a3d5"];
  // 设置图表的配置项和数据
  const option = {
    color: themeColors, // 设置全局颜色
    title: {
      text: '课程子类分布',
      left: 'center',
      textStyle: {
        fontSize: 25, // 设置标题字体大小
        color: 'rgba(0, 0, 0, 0.5)', // 设置标题颜色
        // color:"#a9a3d5"
      }
    },
    tooltip: {
      trigger: 'item',
      textStyle: {
        fontSize: 18 // 设置提示框字体大小
      }
    },
    series: [
      {
        name: '课程子类',
        type: 'pie',
        radius: ['40%', '70%'],
        data: data,
        label: {
          fontSize: 18 // 设置标签字体大小
        },
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        }
      }
    ]
  };

  // 使用刚指定的配置项和数据显示图表。
  myChart.setOption(option);
};

// 在组件卸载时销毁ECharts实例
onUnmounted(() => {
  if (myChart) {
    myChart.dispose();
  }
});
</script>