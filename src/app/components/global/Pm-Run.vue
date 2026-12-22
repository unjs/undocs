<script setup lang="ts">
import PmCommand from "@app/content/PmCommand.vue";

defineProps({
  script: { type: String, required: true },
});
</script>

<template>
  <PmCommand :command="(pm) => `${pm.command} ${pm.run}${script}`" />
</template>
