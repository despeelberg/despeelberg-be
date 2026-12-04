<template>
  <section class="block">
    <h2 v-if="blockTitle" class="block-title">{{ blockTitle }}</h2>
    <div class="slot">
      <slot></slot>
    </div>
  </section>
</template>

<script>
export default {
  name: "block",
  props: {
    blockTitle: String,
  },
};
</script>

<style scoped>
.block {
  margin-bottom: var(--space-12);
}

.block-title {
  margin-bottom: 12px;
  font-weight: 800;
  font-size: 26px;
  line-height: 1.2;
  color: var(--night-blue);
}

.slot {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
}

.no-flex .slot {
  display: block;
}

.slot >>> p,
.slot >>> ul {
  max-width: 68ch;
  margin: 0 0 12px;
  font-size: 18px;
  color: var(--night-blue);
}
.slot >>> ul {
  padding-left: 22px;
}
.slot >>> li {
  margin: 6px 0;
}
.slot >>> li::marker {
  color: var(--speelberg-blue);
}
.slot >>> b {
  font-weight: 800;
}
.slot >>> .link {
  color: var(--deep-blue);
  font-weight: 700;
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
}
.slot >>> iframe {
  border-radius: var(--radius-photo);
  margin-top: 8px;
}
</style>
