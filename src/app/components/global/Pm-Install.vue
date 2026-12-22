<script setup lang="ts">
import PmCommand from "@app/content/PmCommand.vue";

defineProps({
  name: { type: String, required: true },
});
</script>

<template>
  <PmCommand :command="(pm) => `${pm.command} ${pm.install}${name}`" />
</template>
