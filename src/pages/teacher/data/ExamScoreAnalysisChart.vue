<template>
  <div ref="chartRef" className="chart" style="margin-top:100px"></div>
</template>

<script setup>
import { ref, onMounted, watch, nextTick, computed } from 'vue';
import * as echarts from 'echarts';

const props = defineProps({
  data: {
    type: Array,
    required: true,
  },
});

const chartRef = ref(null);
let chartInstance = null;

// 计算平均分
const averageScore = computed(() => {
  const total = props.data.reduce((acc, item) => acc + item.totalScore, 0);
  return props.data.length ? (total / props.data.length).toFixed(2) : 0;
});

const initChart = () => {
  if (chartInstance) {
    chartInstance.dispose();
  }
  chartInstance = echarts.init(chartRef.value);

  const names = props.data.map(item => item.name); // 获取考试名称
  const scores = props.data.map(item => item.totalScore); // 获取总分

  const option = {
    title: {
      text: '考试成绩变化趋势',
    },
    tooltip: {
      trigger: 'axis',
      formatter: function (params) {
        params = params[0];
        return `考试名称: ${params.name}<br/>总分:${params.value}`;
      },
      axisPointer: {
        animation: false,
      },
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: names, // 使用考试名称作为 x 轴数据
      axisLabel: {
        rotate: 0, // X轴标签不倾斜
        fontSize: 18, // 加大X轴字体大小
      },
    },
    yAxis: {
      type: 'value',
      min: 0, // 设置Y轴最小值为0
      max: 100, // 设置Y轴最大值为100
      interval: 20, // 设置刻度间隔
      nameLocation: 'end', // Y轴名称位置
      nameGap: 30, // Y轴名称与轴线之间的距离
      axisLabel: {
        rotate: 0, // X轴标签不倾斜
        fontSize: 18, // 加大X轴字体大小
      },
      // 添加平均分的水平线
      splitLine: {
        show: true,
        lineStyle: {
          color: '#d9d9d9',
          type: 'dashed'
        }
      },
      // 添加平均分的标记线
      markLine: {
        silent: true,
        data: [{
          yAxis: averageScore.value,
          lineStyle: {
            color: '#ef1010'
          },
          label: {
            formatter: '平均分: {c}',
            position: 'end'
          }
        }]
      }
    },
    series: [
      {
        name: '总分',
        type: 'line', // 折线图
        smooth: false, // 不使用平滑曲线
        // symbol: 'none', // 线条上的标记样式为无
        sampling: 'average',
        itemStyle: {
          color: 'rgb(206,98,30)'
        },
        data: scores
      }
    ]
  };

  chartInstance.setOption(option);
};

onMounted(() => {
  initChart();
});

watch(() => props.data, () => {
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
