<template>
  <div ref="chart" style="width: 600px; height: 500px; margin-top: 100px;"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import * as echarts from 'echarts';
import {getRoleId} from '../../../api/admin/users';

const chart = ref(null);
let myChart = null;

// 定义角色ID与名称的映射
const roleMapping = {
  1: '管理员',
  2: '教师',
  3: '学生'
};

onMounted(() => {
  initChart();
});

const fetchData = async () => {
  const data = [];

  // 依次为每个角色ID获取用户数量
  for (const roleId of Object.keys(roleMapping)) {
    try {
      const res = await getRoleId(Number(roleId));
      data.push({
        value: res.data.length,
        name: roleMapping[roleId]
      });
    } catch (error) {
      console.error(`Failed to fetch data for role ID ${roleId}:`, error);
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
  const themeColors = ['#FF6F61', '#8c80af', '#88B04B', '#F7CAC9', '#92A8D1']; // 自定义主题颜色

  // 设置图表的配置项和数据
  const option = {
    color: themeColors, // 设置全局颜色
    title: {
      text: '用户角色分布',
      left: 'center',
      // top: '10%', // 调整标题距离顶部的距离
      textStyle: {
        fontSize: 25, // 设置标题字体大小
        color: 'rgba(0, 0, 0, 0.5)' // 设置标题颜色
      }
    },
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b}: {c} ({d}%)', // 自定义提示框格式
      textStyle: {
        fontSize: 18 // 设置提示框字体大小
      }
    },
    series: [
      {
        name: '角色',
        type: 'pie',
        radius: ['40%', '70%'], // 创建环形图，第一个值是内半径，第二个值是外半径
        center: ['50%', '50%'], // 图表中心位置
        avoidLabelOverlap: false,
        label: {
          show: true,
          position: 'outside',
          fontSize: 18, // 设置标签字体大小
          formatter: '{b}: {c} ({d}%)'
        },
        itemStyle: {
          borderWidth: 2, // 边框宽度，用于模拟扇区间隙
          borderColor: '#fff' // 边框颜色，白色可以模拟间隙效果
        },
        emphasis: {
          label: {
            show: true,
            fontSize: '20',
            fontWeight: 'bold'
          }
        },
        data: data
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