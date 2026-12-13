<template>
  <section id="hero" class="on-blue">
    <div class="wrap hero-grid">
      <div class="hero-text">
        <!-- The kicker is part of the h1 so the page's main heading carries our name. -->
        <h1 class="hero-heading">
          <span class="kicker">
            <img src="@/assets/brand/icons/sun-yellow.svg" alt="" />
            Speelplein De Speelberg
          </span>
          <span class="display hero-title">
            Zomervakantie <span class="scribble-under">2027</span>
          </span>
        </h1>

        <p class="lead">
          Op ons speelplein spelen kinderen van 3 tot 15 jaar tot ze alles rond zich vergeten.
          Op Tomberg 21A in Beveren-Leie (Waregem).
        </p>

        <div class="dates">
          <span class="pill">1 – 16 juli</span>
          <span class="pill">16 – 31 augustus</span>
        </div>

        <div class="actions">
          <a href="https://speelpleinwerking.waregem.be" target="_blank" rel="noopener" class="btn btn-yellow">
            Schrijf je kind in
          </a>
          <router-link to="/ouders" class="btn btn-ghost">Info voor ouders</router-link>
        </div>
      </div>

      <div class="hero-visual">
        <figure class="polaroid">
          <!-- Served from public/hero so index.html can preload it before the app loads.
               Files there are cached for a year: give a changed photo a new name (v3, ...)
               and update it here and in public/index.html. -->
          <img
            src="/hero/kring-v2-860.webp"
            srcset="/hero/kring-v2-480.webp 480w, /hero/kring-v2-640.webp 640w, /hero/kring-v2-860.webp 860w"
            sizes="(max-width: 560px) 80vw, 440px"
            fetchpriority="high"
            alt="Een grote groep kinderen zit in een kring op het gras"
          />
        </figure>
        <div class="sticker hero-sticker">Hele dag €5</div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "slideshow",
};
</script>

<style scoped>
#hero {
  padding: clamp(40px, 7vw, 96px) 0 clamp(56px, 8vw, 112px);
  overflow: hidden;
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  align-items: center;
  gap: clamp(32px, 6vw, 80px);
}

.hero-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
}

.hero-heading {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
}

.hero-title {
  display: block;
  color: var(--speelberg-yellow);
  font-size: clamp(32px, 8.6vw, 64px);
  line-height: 1;
  margin-bottom: 10px;
}

.lead {
  max-width: 34ch;
  font-style: italic;
  font-size: clamp(19px, 2vw, 24px);
  line-height: 1.4;
  color: var(--paper);
}

.dates {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 8px;
}

.hero-visual {
  position: relative;
  padding: 24px 24px 0 0;
}

.hero-sticker {
  position: absolute;
  top: -12px;
  right: -8px;
  width: 136px;
  height: 136px;
}

@media (max-width: 820px) {
  .hero-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .hero-visual {
    max-width: 440px;
    margin: 0 auto;
    padding: 24px 12px 0;
  }
  .hero-sticker {
    width: 112px;
    height: 112px;
    font-size: 17px;
    right: -4px;
  }
}
</style>
