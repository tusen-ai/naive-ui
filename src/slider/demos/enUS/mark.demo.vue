<markdown>
# Mark
</markdown>

<script lang="ts" setup>
import { ref } from 'vue'

const value = ref([50, 70])
const marks = {
  34: 'Amazing',
  75: 'Good'
}
</script>

<template>
  <n-space vertical>
    <n-slider v-model:value="value" range :marks="marks" :step="10" />
    <n-space>
      <n-input-number
        :value="value[0]"
        size="small"
        @update:value="
          (v) => {
            if (v !== null) value[0] = v
          }
        "
      />
      <n-input-number
        :value="value[1]"
        size="small"
        @update:value="
          (v) => {
            if (v !== null) value[1] = v
          }
        "
      />
    </n-space>
  </n-space>
</template>
