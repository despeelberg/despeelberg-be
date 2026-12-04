<template>
  <header id="navbar" class="on-blue">
    <div class="wrap nav-wrap">
      <router-link to="/" class="brand" aria-label="Speelplein De Speelberg — home">
        <img
          class="logo"
          src="@/assets/brand/logo-horizontal-yellow.svg"
          alt="Speelplein De Speelberg"
          width="167"
          height="56"
        />
      </router-link>

      <button
        class="menu-btn"
        :aria-expanded="menuOpen ? 'true' : 'false'"
        aria-controls="main-nav"
        @click="menuOpen = !menuOpen"
      >
        <fa :icon="['fas', 'bars']"></fa>
        <span>Menu</span>
      </button>

      <nav id="main-nav" class="main-nav" :class="{ open: menuOpen }" @click="menuOpen = false">
        <router-link :to="{ path: '/', hash: '#info' }" class="link">Info</router-link>
        <router-link :to="{ path: '/', hash: '#kalender' }" class="link">Kalender</router-link>
        <router-link to="/vacature" class="link">Vacature</router-link>
        <router-link :to="{ path: '/', hash: '#fotos' }" class="link">Foto's</router-link>
        <router-link :to="{ path: '/', hash: '#contact' }" class="link">Contact</router-link>

        <div class="socials">
          <a href="https://www.facebook.com/despeelbergvzw" target="_blank" rel="noopener" aria-label="Facebook">
            <fa :icon="['fab', 'facebook-f']"></fa>
          </a>
          <a href="https://www.instagram.com/speelpleindespeelberg/" target="_blank" rel="noopener" aria-label="Instagram">
            <fa :icon="['fab', 'instagram']"></fa>
          </a>
          <a href="mailto:info@despeelberg.be" aria-label="E-mail">
            <fa :icon="['fas', 'envelope']"></fa>
          </a>
        </div>

        <a href="https://speelpleinwerking.waregem.be" target="_blank" rel="noopener" class="btn btn-yellow nav-cta">
          Inschrijven
        </a>
      </nav>
    </div>
  </header>
</template>

<script>
export default {
  name: "navbar",
  data() {
    return { menuOpen: false };
  },
};
</script>

<style scoped>
#navbar {
  position: sticky;
  top: 0;
  z-index: 20;
  border-bottom: 2px solid var(--paper);
}

.nav-wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  min-height: 80px;
}

.brand {
  display: flex;
  flex-shrink: 0;
  padding: 10px 0;
}
.logo {
  height: 56px;
  width: auto;
}

.main-nav {
  display: flex;
  align-items: center;
  gap: 6px;
}

.link {
  padding: 8px 12px;
  color: var(--paper);
  font-weight: 800;
  font-size: 14px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  border-radius: var(--radius-pill);
  transition: color 0.15s linear;
}
.link:hover,
.link.router-link-exact-active:not([href*="#"]) {
  color: var(--speelberg-yellow);
}

.socials {
  display: flex;
  gap: 4px;
  margin: 0 8px;
}
.socials a {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  color: var(--paper);
  font-size: 17px;
  border-radius: 50%;
  transition: color 0.15s linear;
}
.socials a:hover {
  color: var(--speelberg-yellow);
}

.nav-cta {
  padding: 10px 20px;
  font-size: 15px;
}

.menu-btn {
  display: none;
  align-items: center;
  gap: 8px;
  background: none;
  border: 2px solid var(--paper);
  border-radius: var(--radius-pill);
  color: var(--paper);
  padding: 8px 16px;
  font: 800 14px/1 var(--font-sans);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
}

@media (max-width: 960px) {
  .menu-btn {
    display: inline-flex;
  }
  .logo {
    height: 48px;
  }
  .main-nav {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    gap: 2px;
    padding: 12px var(--gutter) 24px;
    background: var(--speelberg-blue);
    border-bottom: 2px solid var(--paper);
  }
  .main-nav.open {
    display: flex;
  }
  .link {
    padding: 12px 0;
    font-size: 16px;
  }
  .socials {
    margin: 8px 0 16px;
  }
  .nav-cta {
    justify-content: center;
  }
}
</style>
