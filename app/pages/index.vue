<template>
  <BasicPage>
    <NuxtPage />
    <Body class="scroll-y" />
  </BasicPage>
</template>

<script setup lang="ts">
await useRailways().fetchCorporations()
</script>
