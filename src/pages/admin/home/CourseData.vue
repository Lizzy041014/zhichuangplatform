<template>
  <div ref="chart" style="width: 100%; height: 500px;margin-top:100px;"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import * as echarts from 'echarts';
import { getByCategoryIdCourse } from '../../../api/front/course'; // 假设API在api.js中定义

const chart = ref(null);
let myChart = null;

// 定义课程方向ID与名称的映射（假设你有这些信息）
const courseDirectionMapping = {
  1: '程序设计语言',
  2: '计算机基础',
  3: '算法设计',
  4: '计算机系统',
  5: '大数据',
  6: '人工智能',
  7: '数据库',
  8: 'Web技术',
  9: '网络与安全',
  10: '软件工程',
  11: '电子信息',
  12: '云计算',
  13: '虚拟仿真',
  14: '物联网'
};

onMounted(() => {
  initChart();
});

const fetchData = async () => {
  const data = [];

  // 获取每个课程方向下的所有课程
  for (const directionId of Object.keys(courseDirectionMapping)) {
    try {
      const coursesRes = await getByCategoryIdCourse(Number(directionId));
      const courses = coursesRes.data;

      // 按子类分组并统计课程数量
      const subCategories = {};
      courses.forEach(course => {
        if (!subCategories[course.categoryId]) {
          subCategories[course.categoryId] = {
            id: course.categoryId,
            name: `${courseDirectionMapping[directionId]}-${course.id}`, // 假设这里需要更具体的子类名
            count: 0
          };
        }
        subCategories[course.categoryId].count++;
      });

      data.push({
        id: directionId,
        name: courseDirectionMapping[directionId],
        subCategories: Object.values(subCategories)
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
  const rawData = await fetchData();

  // 将数据转换为适合分组柱状图的格式
  const categories = rawData.map(item => item.name);
  const seriesData = {};

  rawData.forEach(item => {
    item.subCategories.forEach(subCat => {
      if (!seriesData[subCat.name]) {
        seriesData[subCat.name] = {
          name: subCat.name,
          type: 'bar',
          stack: 'total',
          data: Array(rawData.length).fill(0)
        };
      }
      const index = rawData.findIndex(d => d.id === item.id);
      seriesData[subCat.name].data[index] = subCat.count; // 设置子类的课程数量
    });
  });

  const series = Object.values(seriesData);

  // 设置图表的主题颜色
  const themeColors = ['#FF6F61', '#6B5B95', '#88B04B', '#F7CAC9', '#92A8D1', '#FEE75C', '#FA7268', '#96E6A1', '#DDEBF7', '#AED6DC', '#FAD7A0', '#D7BDE2', '#D2B4DE', '#D5DBDB']; // 自定义主题颜色

  // 设置图表的配置项和数据
  const option = {
    color: themeColors, // 设置全局颜色
    title: {
      text: '课程分布',
      left: 'center',
      // top: '10%', // 调整标题距离顶部的距离
      textStyle: {
        fontSize: 25, // 设置标题字体大小
        color: 'rgba(0, 0, 0, 0.5)' // 设置标题颜色
      }
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {
      data: Object.keys(seriesData),
      top: '-20%'
    },
    xAxis: {
      type: 'category',
      data: categories,
      axisLabel: {
        rotate: 45, // 标签旋转以适应长文本
        fontSize: 14
      }
    },
    yAxis: {
      type: 'value'
    },
    series: series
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