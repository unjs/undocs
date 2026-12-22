<script setup lang="ts">
import PmCommand from "@app/content/PmCommand.vue";

defineProps({
  command: { type: String, required: true },
});
</script>

<template>
  <PmCommand :command="(pm) => `${pm.x}${command}`" />
</template>
