<template>
  <span id="emphasis" :class="[type]" v-if="!block">
      <slot></slot>
  </span>
  <div class="block" :class="[type]" v-else>
      <slot></slot>
  </div>
</template>

<script>
export default {
    name: "emphasis",
    props: {
        type: String,
        block: Boolean
    }
}
</script>

<style scoped>
.info { color: var(--deep-blue); }
.alert,
.warning { color: var(--night-blue); background: var(--coral); padding: 0 4px; border-radius: 4px; }

.block {
    width: 100%;
    padding: 12px 20px;
    margin-bottom: 8px;
    border-radius: var(--radius-sm);
    color: var(--night-blue);
    background: var(--cream);
}
.block.info { background: var(--speelberg-blue); color: var(--paper); }
.block.alert,
.block.warning { background: var(--coral); color: var(--night-blue); }
</style>
