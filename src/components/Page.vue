<template>
  <div class="page">
    <nav-bar></nav-bar>

    <header class="page-head on-blue">
      <div class="wrap">
        <router-link to="/" class="back">
          <fa :icon="['fas', 'angle-left']"></fa> Terug naar home
        </router-link>
        <span v-if="kicker" class="kicker">
          <img :src="iconSrc" alt="" />
          {{ kicker }}
        </span>
        <h1 class="page-title display"><slot name="header"></slot></h1>
        <span class="squiggle" aria-hidden="true"></span>
      </div>
    </header>

    <main class="main">
      <div class="wrap content">
        <slot></slot>
      </div>
    </main>

    <Footer></Footer>
  </div>
</template>

<script>
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

export default {
  name: "Page",
  components: { NavBar, Footer },
  props: {
    kicker: String,
    icon: {
      type: String,
      default: "star",
    },
  },
  computed: {
    iconSrc() {
      return require("@/assets/brand/icons/" + this.icon + "-yellow.svg");
    },
  },
};
</script>

<style scoped>
.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.page-head {
  padding: var(--space-8) 0 var(--space-12);
}
.page-head .wrap {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}

.back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: var(--space-4);
  font-weight: 700;
  font-size: 15px;
  color: var(--paper);
}
.back:hover {
  color: var(--speelberg-yellow);
}

.page-title {
  color: var(--speelberg-yellow);
  font-size: clamp(38px, 6vw, 64px);
  max-width: 18ch;
}

.main {
  flex: 1 0 auto;
}
.content {
  padding-top: var(--space-12);
  padding-bottom: var(--space-8);
}
</style>
