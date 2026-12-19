<markdown>
# 延迟渲染模式

当面板内容较多时，拖拽过程中频繁触发文本重排或样式重绘可能会导致卡顿，影响用户体验。通过设置 `lazy` 为 `true`，可以延迟到拖拽结束时再更新面板尺寸。
</markdown>

<script setup lang="ts">
import { ref } from 'vue'

const split = ref<number>(0.8)
</script>

<template>
  <n-split v-model:size="split" lazy style="height: 200px">
    <template #1>
      <div style="height: 100%; overflow: auto">
        在前端开发中，MathJax 是一个广泛使用的库，用于在网页中渲染数学公式。由于
        MathJax
        渲染的数学公式通常是动态生成的，因此在实际使用中，容器的大小可能发生变化，进而触发浏览器的重绘过程。容器大小变化引起的
        CSS 重绘对性能有一定的影响，尤其是在页面频繁更新或者公式内容复杂时。
        MathJax 渲染过程包括解析 LaTeX 或 MathML
        格式的数学公式，将其转换为浏览器可渲染的格式（如 HTML、SVG 或
        MathML）。在这个过程中，MathJax
        会根据容器的大小来计算公式的最终显示效果。如果容器的大小发生变化（例如，浏览器窗口调整或某些
        DOM 元素改变了尺寸），MathJax
        会重新计算公式的布局，从而触发浏览器的重绘。通过延迟更新面板尺寸，可以避免拖拽过程中的频繁重排和重绘，保持拖动流畅。
      </div>
    </template>
    <template #2>
      公式渲染或复杂表格等场景下，可以开启延迟渲染优化体验。
    </template>
  </n-split>
</template>
