<template>
  <div
    ref="chartDom"
    class="echarts-container"
    style="width: 1200px; height: 500px"
  ></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch } from "vue";
import * as echarts from "echarts";
import type { EChartsOption } from "echarts";

// 定义 props
const props = defineProps({
  signRecords: {
    type: Array as () => { signDate: string; doQuestionNum: number }[],
    default: () => []
  }
});

const chartDom = ref<HTMLElement | null>(null);
let myChart: echarts.ECharts | null = null;

// 初始化图表
const initChart = () => {
  if (chartDom.value) {
    myChart = echarts.init(chartDom.value);
    renderChart();
  }
};

// 渲染图表
const renderChart = () => {
  if (myChart) {
    const option: EChartsOption = {
      title: {
        top: 30,
        left: "center",
        text: "每日刷题记录"
      },
      tooltip: {},
      visualMap: {
        min: 1,
        max: 201,
        type: "piecewise",
        orient: "horizontal",
        left: "center",
        top: 65
      },
      calendar: {
        top: 120,
        left: 30,
        right: 30,
        cellSize: ["auto", 13],
        range: new Date().getFullYear().toString(), // 默认显示当前年份
        itemStyle: {
          borderWidth: 0.5
        },
        yearLabel: { show: false }
      },
      series: {
        type: "heatmap",
        coordinateSystem: "calendar",
        data: formatSignRecords(props.signRecords) // 格式化签到记录
      }
    };
    myChart.setOption(option);
  }
};

// 格式化签到记录
const formatSignRecords = (
  records: { signDate: string; doQuestionNum: number }[]
): [string, number][] => {
  return records.map((record) => [record.signDate, record.doQuestionNum]);
};

// 监听窗口大小变化，重新渲染图表
const resizeChart = () => {
  if (myChart) {
    myChart.resize();
  }
};

// 监听 props.signRecords 变化，重新渲染图表
watch(
  () => props.signRecords,
  () => {
    renderChart();
  }
);

onMounted(() => {
  initChart();
  window.addEventListener("resize", resizeChart, { passive: true });
});

onBeforeUnmount(() => {
  if (myChart) {
    myChart.dispose();
  }
  window.removeEventListener("resize", resizeChart);
});
</script>

<style scoped>
.echarts-container {
  width: 100%;
  height: 500px; /* 可以根据需要调整高度 */
}
</style>
