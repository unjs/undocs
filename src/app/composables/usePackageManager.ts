/**
 * The visitor's package manager, shared by every `pm-*` block on the page and
 * remembered across loads.
 *
 * The server always renders the first entry, so the stored choice is applied in
 * `onMounted` to keep the first client render identical.
 */
import { computed, onMounted } from "vue";
import { useState } from "@app/composables/useState.ts";
import { packageManagers } from "@app/utils/pm.ts";
import { readStorage, writeStorage } from "@app/utils/storage.ts";

const STORAGE_KEY = "undocs-pm";

export type PackageManager = (typeof packageManagers)[number];

export function usePackageManager() {
  const name = useState<string>("package-manager", () => packageManagers[0].name);

  const current = computed<PackageManager>(
    () => packageManagers.find((pm) => pm.name === name.value) ?? packageManagers[0],
  );

  function select(value: PackageManager["name"]) {
    name.value = value;
    writeStorage(STORAGE_KEY, value);
  }

  onMounted(() => {
    const stored = readStorage(STORAGE_KEY);
    if (packageManagers.some((pm) => pm.name === stored)) name.value = stored as string;
  });

  return { current, select };
}
