<markdown>
# Lazy

When panes contain heavy content, frequent resizing during dragging can trigger expensive reflows and repaints. Set `lazy` to `true` to defer updating the pane size until dragging ends.
</markdown>

<script setup lang="ts">
import { ref } from 'vue'

const split = ref<number>(0.8)
</script>

<template>
  <n-split v-model:size="split" lazy style="height: 200px">
    <template #1>
      <div style="height: 100%; overflow: auto">
        In front-end development, MathJax is a widely used library for rendering
        mathematical formulas in web pages. Because MathJax renders formulas
        dynamically, container size changes can trigger expensive browser
        reflows and repaints, especially when pages update frequently or contain
        complex formulas. The MathJax rendering process parses LaTeX or MathML
        formats and converts them into browser-renderable output such as HTML,
        SVG, or MathML. During this process, MathJax computes layout based on
        the container size, so frequent resizing during dragging can degrade
        interactivity. Deferring size updates until dragging ends avoids
        repeated reflows and keeps dragging smooth.
      </div>
    </template>
    <template #2>
      Useful for heavy rendering scenarios such as formulas or large tables.
    </template>
  </n-split>
</template>
