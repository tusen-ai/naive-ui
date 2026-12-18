<markdown>
# 折叠

折叠在响应式布局下依然生效。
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
    <n-form-item-gi label="数量">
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
    <n-form-item-gi label="折叠后行数">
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
    <n-form-item-gi label="打开后缀节点">
      <n-switch v-model:value="showSuffix" />
    </n-form-item-gi>
    <n-form-item-gi label="折叠栅格">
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
      {{ overflow ? '存在溢出' : '不存在溢出' }}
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
