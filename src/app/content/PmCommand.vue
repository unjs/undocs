<script setup lang="ts">
/**
 * One command line with a package manager switch. Shared by `pm-install`,
 * `pm-run` and `pm-x`, which differ only in the command they build.
 */
import { computed, ref } from "vue";
import Icon from "@app/components/global/Icon.vue";
import DropdownMenu from "@app/components/ui/DropdownMenu.vue";
import { useCodeIcon } from "@app/composables/useCodeIcon.ts";
import { usePackageManager, type PackageManager } from "@app/composables/usePackageManager.ts";
import { packageManagers } from "@app/utils/pm.ts";

const props = defineProps<{
  command: (pm: PackageManager) => string;
}>();

const resolveCodeIcon = useCodeIcon();
const { current, select } = usePackageManager();

const code = computed(() => props.command(current.value));
const bin = computed(() => code.value.split(" ")[0]);
const args = computed(() => code.value.slice(bin.value.length + 1));

const items = computed(() =>
  packageManagers.map((pm) => ({
    label: pm.name,
    icon: resolveCodeIcon(pm.name),
    type: "checkbox" as const,
    checked: pm.name === current.value.name,
    onSelect: () => select(pm.name),
  })),
);

const copied = ref(false);
async function copy() {
  try {
    await navigator.clipboard.writeText(code.value);
    copied.value = true;
    setTimeout(() => (copied.value = false), 1500);
  } catch {
    // Clipboard may be unavailable (e.g. insecure context): fail silently.
  }
}

// Clicking the text copies it too, unless the click ended a drag selection.
// Pointer-only: the copy button is the keyboard and screen reader path.
function copyOnClick() {
  if (window.getSelection()?.isCollapsed === false) return;
  copy();
}
</script>

<template>
  <div class="pm-command my-4 flex rounded-lg border border-border bg-muted">
    <!-- The chooser doubles as the command's first word (`npm`, `npx`, ...). It is
         `select-none` because a selection running across a button copies its text,
         and the `pre` repeats the word at zero size: selecting the line copies the
         whole command exactly once, and screen readers read it. -->
    <DropdownMenu
      v-slot="{ open }"
      :modal="false"
      :items="items"
      :content="{ align: 'start' }"
      :ui="{ content: 'min-w-32' }"
      size="sm"
    >
      <button
        type="button"
        class="my-1.5 ml-1.5 inline-flex h-7 shrink-0 select-none items-center gap-1.5 rounded-md px-2 text-sm text-muted-foreground transition hover:bg-accent hover:text-foreground data-[state=open]:bg-accent"
        :aria-label="`${bin} (change package manager)`"
      >
        <Icon :name="resolveCodeIcon(current.name)" class="size-4 shrink-0" />
        <span class="font-mono font-bold text-foreground">{{ bin }}</span>
        <Icon
          name="i-lucide-chevron-down"
          class="size-3 shrink-0 transition-transform duration-200"
          :class="open && 'rotate-180'"
        />
      </button>
    </DropdownMenu>

    <pre
      class="m-0 min-w-0 flex-1 cursor-pointer py-2.5 pr-3 pl-0.5 text-sm wrap-anywhere whitespace-pre-wrap"
      @click="copyOnClick"
    ><code class="font-mono text-foreground"><span class="text-[0px]">{{ bin }} </span>{{ args }}</code></pre>

    <button
      type="button"
      class="m-1.5 inline-flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition hover:text-foreground"
      :aria-label="copied ? 'Copied' : 'Copy code'"
      @click="copy"
    >
      <Icon :name="copied ? 'i-lucide-check' : 'i-lucide-copy'" class="size-3.5" />
    </button>
  </div>
</template>
