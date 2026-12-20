<markdown>
# Basic
</markdown>

<script lang="ts" setup>
import { ref } from 'vue'

const value = ref(50)
</script>

<template>
  <n-space vertical>
    <n-slider v-model:value="value" :step="10" />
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
