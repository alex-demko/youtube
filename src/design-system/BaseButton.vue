<script setup>
defineProps({
  active: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <button class="base-button" :class="{ active }" type="button">
    <slot />
  </button>
</template>
