<template>
  <div ref="chartRef" className="chart"></div>
</template>

<script setup>
import {ref, onMounted, watch} from 'vue';
import * as echarts from 'echarts';

const props = defineProps({
  data: {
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

  const option = {
    title: {
      text: '作业成绩分析',
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
      },
    },
    xAxis: {
      type: 'category',
      data: props.data.map(item => item.name),
      axisLabel: {
        rotate: 0, // X轴标签不倾斜
        fontSize: 18, // 加大X轴字体大小
      },
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        rotate: 0, // X轴标签不倾斜
        fontSize: 18, // 加大X轴字体大小
      },
    },
    series: [
      {
        name: '得分',
        type: 'bar',
        data: props.data.map(item => item.score),
      },
    ],
  };

  chartInstance.setOption(option);
};

onMounted(() => {
  initChart();
});

watch(() => props.data, () => {
  nextTick(initChart);
}, {deep: true});

defineExpose({resize: () => chartInstance && chartInstance.resize()});
</script>

<style scoped>
.chart {
  width: 100%;
  height: 400px;
}
</style>