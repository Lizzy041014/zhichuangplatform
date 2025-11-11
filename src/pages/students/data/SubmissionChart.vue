<template>
  <div ref="chartRef" class="chart"></div>
</template>

<script setup>
import { ref, onMounted, watch, nextTick } from 'vue';
import * as echarts from 'echarts';

const props = defineProps({
  chartData: {
    type: Object,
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
      text: '作业提交情况分析',
      left: 'center'
    },
    tooltip: {
      trigger: 'item'
    },
    series: [
      {
        name: '提交状态',
        type: 'pie',
        radius: '50%',
        data: [
          { value: props.chartData.submitted, name: '已提交' },
          { value: props.chartData.notSubmitted, name: '未提交' }
        ],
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

  chartInstance.setOption(option);
};

onMounted(() => {
  initChart();
});

watch(() => props.chartData, () => {
  nextTick(() => initChart());
}, { deep: true });

defineExpose({ resize: () => chartInstance && chartInstance.resize() });
</script>

<style scoped>
.chart {
  width: 50%;
  height: 400px;
  margin-left:10px;
}
</style>