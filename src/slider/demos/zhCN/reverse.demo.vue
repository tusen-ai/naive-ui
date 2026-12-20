<markdown>
# 倒转

设定 `reverse` 可以将轨道倒转过来。
</markdown>

<script lang="ts" setup>
import { ref } from 'vue'

const value = ref(0)
</script>

<template>
  <n-space vertical>
    <n-slider v-model:value="value" :step="10" reverse />
    <n-input-number
      :value="value"
      size="small"
      @update:value="
        (v) => {
          if (v !== null) value = v
        }
      "
    />
  </n-space>
</template>
