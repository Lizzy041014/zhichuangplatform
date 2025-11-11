<template>
  <div ref="chartRef" class="chart" style="margin-top:100px;"></div>
</template>

<script setup>
import { ref, onMounted, watch, nextTick } from 'vue';
import * as echarts from 'echarts';

const props = defineProps({
  paperList: {
    type: Array,
    required: true,
  },
});

const chartRef = ref(null);
let chartInstance = null;

const initChart = () => {
  if (chartInstance) {
    chartInstance.dispose();
  }
  chartInstance = echarts.init(chartRef.value);

  const names = props.paperList.map(item => item.name); // 获取考试名称

  // 如果 item.score 是单个数值，直接使用 item.totalScore 或 item.score
  const scores = props.paperList.map(item => item.totalScore || item.score);

  // 计算最高分、最低分和平均分
  const maxScore = Math.max(...scores);
  const minScore = Math.min(...scores);
  const avgScore = (scores.reduce((acc, val) => acc + val, 0) / scores.length).toFixed(2);

  // 如果 item.score 是数组，可以这样做：
  /*
  const maxScores = props.paperList.map(item => Array.isArray(item.score) ? Math.max(...item.score) : item.totalScore);
  const minScores = props.paperList.map(item => Array.isArray(item.score) ? Math.min(...item.score) : item.totalScore);
  */

  const option = {
    title: {
      text: '考试成绩分析',
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {
      data: ['最高分', '最低分', '平均分']
    },
    xAxis: {
      type: 'category',
      data: names,
      axisLabel: {
        rotate: 0, // 标签倾斜以适应长名称
        fontSize:18
      }
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: '最高分',
        type: 'bar',
        data: [maxScore], // 注意这里我们传递的是单个值
        itemStyle: {
          color: '#3398DB'
        }
      },
      {
        name: '最低分',
        type: 'bar',
        data: [minScore], // 注意这里我们传递的是单个值
        itemStyle: {
          color: '#d48265'
        }
      },
      {
        name: '平均分',
        type: 'line',
        data: [avgScore], // 注意这里我们传递的是单个值
        smooth: true,
        itemStyle: {
          color: '#FF7F50'
        }
      }
    ]
  };

  chartInstance.setOption(option);
};

onMounted(() => {
  initChart();
});

watch(() => props.paperList, () => {
  nextTick(() => initChart());
}, { deep: true });

defineExpose({ resize: () => chartInstance && chartInstance.resize() });
</script>

<style scoped>
.chart {
  width: 100%;
  height: 400px;
}
</style>