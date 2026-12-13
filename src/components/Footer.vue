<template>
  <footer id="footer" class="on-blue">
    <div class="wrap">
      <div class="cols">
        <div class="col brand-col">
          <img src="@/assets/brand/logo-horizontal-yellow.svg" alt="Speelplein De Speelberg" class="logo" width="200" height="67" loading="lazy" />
          <p class="tagline">Spelen tot je alles rond je vergeet.</p>
        </div>

        <div class="col">
          <h4>Speelplein De Speelberg vzw</h4>
          <address>
            Tomberg 21A<br />
            8791 Beveren-Leie
          </address>
        </div>

        <div class="col">
          <h4>Contact</h4>
          <a href="tel:+32478353110" class="link">+32 478 35 31 10</a>
          <a href="mailto:info@despeelberg.be" class="link">info@despeelberg.be</a>
          <a href="https://www.facebook.com/despeelbergvzw" target="_blank" rel="noopener" class="link">Facebook</a>
          <a href="https://www.instagram.com/speelpleindespeelberg/" target="_blank" rel="noopener" class="link">Instagram</a>
        </div>

        <div class="col">
          <h4>Nuttige links</h4>
          <a href="https://www.waregem.be/" target="_blank" rel="noopener" class="link">Stad Waregem</a>
          <a href="https://www.chiro-leieland.be/" target="_blank" rel="noopener" class="link">Chiro Leieland</a>
          <a href="https://www.speelplein.net/" target="_blank" rel="noopener" class="link">Vlaamse Dienst Speelpleinwerk</a>
        </div>
      </div>

      <div class="bottom">
        <span>© {{ year }} Speelplein De Speelberg vzw</span>
        <span class="dots" aria-hidden="true">
          <i style="background: var(--sky)"></i>
          <i style="background: var(--candy-pink)"></i>
          <i style="background: var(--coral)"></i>
          <i style="background: var(--speelberg-yellow)"></i>
        </span>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: "ft",
  computed: {
    year() {
      return new Date().getFullYear();
    },
  },
};
</script>

<style scoped>
#footer {
  flex-shrink: 0;
  padding: var(--space-12) 0 var(--space-8);
}

.cols {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr 1.2fr;
  gap: var(--space-8);
  padding-bottom: var(--space-8);
}

.logo {
  width: 200px;
  height: auto;
}
.tagline {
  margin-top: 12px;
  font-style: italic;
}

h4 {
  margin-bottom: 10px;
  font-weight: 800;
  font-size: 14px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--speelberg-yellow);
}

address {
  font-style: normal;
}

.link {
  display: block;
  padding: 2px 0;
  color: var(--paper);
}
.link:hover {
  text-decoration: underline;
  text-decoration-color: var(--speelberg-yellow);
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
}

.bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-top: var(--space-4);
  border-top: 2px solid var(--paper);
  font-size: 14px;
}

.dots {
  display: flex;
  gap: 8px;
}
.dots i {
  display: block;
  width: 14px;
  height: 14px;
  border-radius: 50%;
}

@media (max-width: 900px) {
  .cols {
    grid-template-columns: 1fr 1fr;
  }
  .brand-col {
    grid-column: 1 / -1;
  }
}
@media (max-width: 520px) {
  .cols {
    grid-template-columns: 1fr;
  }
}
</style>
