<markdown>
# Prefix & suffix

Add prefix and suffix contents.
</markdown>

<script lang="ts" setup>
import { ref } from 'vue'

const value = ref<number | null>(0)
</script>

<template>
  <n-space vertical>
    <n-input-number v-model:value="value">
      <template #prefix>
        $
      </template>
    </n-input-number>
    <n-input-number v-model:value="value">
      <template #suffix>
        %
      </template>
    </n-input-number>
    <n-input-number v-model:value="value" :show-button="false">
      <template #suffix>
        %
      </template>
    </n-input-number>
  </n-space>
</template>
