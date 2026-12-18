<markdown>
# Disabled
</markdown>

<script lang="ts" setup>
import { ref } from 'vue'

const datetime = ref<number | null>(null)
const date = ref<number | null>(null)
const datetimerange = ref<[number, number] | null>(null)
const daterange = ref<[number, number] | null>(null)
const disabled = ref(true)
</script>

<template>
  <n-space vertical>
    <n-date-picker v-model:value="date" type="date" :disabled="disabled" />
    <n-date-picker
      v-model:value="datetime"
      type="datetime"
      :disabled="disabled"
    />
    <n-date-picker
      v-model:value="daterange"
      :disabled="disabled"
      type="daterange"
    />
    <n-date-picker
      v-model:value="datetimerange"
      :disabled="disabled"
      type="datetimerange"
    />
    <n-switch v-model:value="disabled" />
  </n-space>
</template>
