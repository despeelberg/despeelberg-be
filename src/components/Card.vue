<template>
  <router-link v-if="clickable && intern" :to="href" class="card click">
    <img v-if="icon" :src="iconSrc" alt="" class="icon" />
    <h3>{{ title }}</h3>
    <p><slot></slot></p>
    <span class="more" aria-hidden="true">Lees meer →</span>
  </router-link>

  <a
    v-else-if="clickable"
    :href="href"
    class="card click"
    :target="isWeb ? '_blank' : null"
    :rel="isWeb ? 'noopener' : null"
  >
    <img v-if="icon" :src="iconSrc" alt="" class="icon" />
    <h3>{{ title }}</h3>
    <p><slot></slot></p>
    <span v-if="cta" class="more" aria-hidden="true">{{ cta }} →</span>
  </a>

  <div v-else class="card">
    <img v-if="icon" :src="iconSrc" alt="" class="icon" />
    <h3>{{ title }}</h3>
    <p><slot></slot></p>
  </div>
</template>

<script>
export default {
  name: "card",
  props: {
    title: String,
    clickable: Boolean,
    href: String,
    icon: String,
    cta: String,
    intern: {
      type: Boolean,
      default: true,
    },
  },
  computed: {
    iconSrc() {
      return require("@/assets/brand/icons/" + this.icon + "-blue.svg");
    },
    isWeb() {
      return /^https?:/.test(this.href || "");
    },
  },
};
</script>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  width: 100%;
  padding: 28px;
  background: var(--cream);
  color: var(--night-blue);
  border-radius: var(--radius-photo);
  border: 2px solid transparent;
  transition: background-color 0.15s linear, transform 0.15s ease-out;
}

.card.click:hover {
  background: var(--speelberg-yellow);
  transform: translateY(-3px);
}
.card.click:focus-visible {
  border-color: var(--night-blue);
}

.icon {
  width: 44px;
  height: 44px;
  margin-bottom: 4px;
}

h3 {
  font-weight: 800;
  font-size: 22px;
  line-height: 1.2;
}

p {
  margin: 0;
  font-size: 17px;
  color: var(--night-blue);
}

.more {
  margin-top: auto;
  padding-top: var(--space-2);
  font-weight: 800;
  font-size: 15px;
  color: var(--deep-blue);
}
.card.click:hover .more {
  color: var(--night-blue);
}
</style>
