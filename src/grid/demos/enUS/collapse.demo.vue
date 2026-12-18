<markdown>
# Collapse

Collapsing works in responsive layout.
</markdown>

<script lang="ts" setup>
import { ref } from 'vue'

const gridCollapsed = ref(false)
const gridCollapsedRows = ref(1)
const gridItemCount = ref(4)
const showSuffix = ref(true)
</script>

<template>
  <n-grid :cols="2">
    <n-form-item-gi label="Item Count">
      <n-input-number
        :value="gridItemCount"
        :min="1"
        @update:value="
          (v) => {
            if (v !== null) gridItemCount = v
          }
        "
      />
    </n-form-item-gi>
    <n-form-item-gi label="Max Rows After Collapsed">
      <n-input-number
        :value="gridCollapsedRows"
        :min="1"
        @update:value="
          (v) => {
            if (v !== null) gridCollapsedRows = v
          }
        "
      />
    </n-form-item-gi>
    <n-form-item-gi label="Show Suffix Node">
      <n-switch v-model:value="showSuffix" />
    </n-form-item-gi>
    <n-form-item-gi label="Grid Collapsed">
      <n-switch v-model:value="gridCollapsed" />
    </n-form-item-gi>
  </n-grid>
  <n-grid
    :cols="5"
    :collapsed="gridCollapsed"
    :collapsed-rows="gridCollapsedRows"
  >
    <n-gi
      v-for="i in gridItemCount"
      :key="i"
      :class="i % 2 ? 'green' : 'light-green'"
    >
      {{ i }}
    </n-gi>
    <n-gi v-if="showSuffix" suffix class="suffix" #="{ overflow }">
      {{ overflow ? 'Node Overflows Exists' : 'No Node Overflows' }}
    </n-gi>
  </n-grid>
</template>

<style>
.suffix {
  height: 108px;
  border: 1px solid rgba(0, 128, 0, 0.36);
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
}
.light-green {
  height: 108px;
  background-color: rgba(0, 128, 0, 0.12);
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
}
.green {
  height: 108px;
  background-color: rgba(0, 128, 0, 0.24);
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
