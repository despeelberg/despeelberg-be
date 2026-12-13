<template>
  <div class="home">
    <nav-bar></nav-bar>
    <slideshow></slideshow>

    <main>
      <!-- Info -->
      <section id="info" class="section">
        <div class="wrap">
          <div class="section-head">
            <span class="kicker kicker-light">
              <img src="@/assets/brand/icons/star-blue.svg" alt="" />
              Info
            </span>
            <h2 class="display section-title">Kom spelen!</h2>
          </div>

          <div class="grid" id="inschrijvingen">
            <card
              title="Inschrijvingen"
              icon="ball"
              :clickable="true"
              :intern="false"
              href="https://speelpleinwerking.waregem.be"
              cta="Naar het inschrijfplatform"
            >
              Schrijf je kind(eren) in via het platform van Stad Waregem. Je maakt eerst een profiel
              aan, zodat we de nodige gegevens hebben. Inschrijven kan ook aan de poort.
            </card>
            <card title="Voor ouders" icon="heart" :clickable="true" href="/ouders">
              Waar ligt het speelplein? Mag mijn kind al komen spelen? Hoeveel kost een dag op het
              speelplein?
            </card>
            <card title="Voor animatoren" icon="whistle" :clickable="true" href="/animatoren">
              Word je 16 jaar of ouder en heb je zin om animator te worden bij ons? Je bent altijd
              welkom!
            </card>
          </div>
        </div>
      </section>

      <!-- Kalender: when the dates change, also update the two events in public/index.html. -->
      <section id="kalender" class="section on-blue">
        <div class="wrap kalender">
          <div>
            <span class="kicker">
              <img src="@/assets/brand/icons/sun-yellow.svg" alt="" />
              Kalender 2027
            </span>
            <h2 class="display section-title on-blue-title">Zomervakantie</h2>
            <div class="dates">
              <span class="pill pill-yellow">1 – 16 juli</span>
              <span class="pill pill-yellow">16 – 31 augustus</span>
            </div>
          </div>

          <div class="day">
            <dl>
              <div>
                <dt>7:45 – 9:00</dt>
                <dd>De poort staat open</dd>
              </div>
              <div>
                <dt>13:00 – 13:45</dt>
                <dd>Poort open voor de namiddag</dd>
              </div>
              <div>
                <dt>17:30</dt>
                <dd>Iedereen wordt opgehaald aan de poort</dd>
              </div>
            </dl>
            <router-link to="/ouders" class="text-link">Bekijk de hele dag en de prijzen</router-link>
          </div>
        </div>
      </section>

      <!-- Vacature -->
      <section id="vacature" class="section vacature">
        <div class="wrap vacature-inner">
          <div class="sticker vacature-sticker">€14,50 /uur</div>
          <div class="vacature-text">
            <span class="kicker kicker-light">
              <img src="@/assets/brand/icons/whistle-blue.svg" alt="" />
              Vacature
            </span>
            <h2 class="display section-title">Hoofdanimator gezocht!</h2>
            <p>
              We zoeken hoofdanimatoren voor de zomer van 2027. Een betekenisvolle vakantiejob van
              €14,50 per uur. Solliciteer ten laatste op 1 augustus 2027.
            </p>
            <router-link to="/vacature" class="btn btn-blue">Bekijk de vacature</router-link>
          </div>
        </div>
        <img src="@/assets/brand/hill-rainbow.svg" alt="" class="rainbow" />
      </section>

      <!-- Wie zijn wij -->
      <section id="wie" class="section">
        <div class="wrap">
          <div class="section-head">
            <span class="kicker kicker-light">
              <img src="@/assets/brand/icons/heart-blue.svg" alt="" />
              Wie zijn wij?
            </span>
            <h2 class="display section-title">Onze speelpleinploeg</h2>
          </div>
          <div class="grid grid-2">
            <card title="De PIT" icon="star" :clickable="true" href="/pit">
              Professioneel, Innovatief en Tof! Onze stuurgroep staat altijd voor jullie klaar.
            </card>
            <card title="Onze visie" icon="sun" :clickable="true" href="/visie">
              We willen elk kind een echt vakantiegevoel bezorgen: niet zomaar spelen, maar zo hard
              spelen dat je alles rond je vergeet.
            </card>
          </div>
        </div>
      </section>

      <!-- Foto's -->
      <section id="fotos" class="section section-cream">
        <div class="wrap fotos">
          <div class="photos" aria-hidden="true">
            <figure class="polaroid photo-a">
              <img
                src="@/assets/photo-sjoelen-900.webp"
                alt="Kinderen sjoelen op Speelplein De Speelberg"
                srcset="@/assets/photo-sjoelen-480.webp 480w, @/assets/photo-sjoelen-900.webp 900w"
                sizes="(max-width: 900px) 60vw, 360px"
                loading="lazy"
              />
            </figure>
            <figure class="polaroid photo-b">
              <img
                src="@/assets/photo-speelplein-900.webp"
                alt="Spelen op het terrein van Speelplein De Speelberg in Beveren-Leie"
                srcset="@/assets/photo-speelplein-480.webp 480w, @/assets/photo-speelplein-900.webp 900w"
                sizes="(max-width: 900px) 60vw, 360px"
                loading="lazy"
              />
            </figure>
          </div>
          <div class="fotos-text">
            <span class="kicker kicker-light">
              <img src="@/assets/brand/icons/tent-blue.svg" alt="" />
              Foto's
            </span>
            <h2 class="display section-title">Kijk mee</h2>
            <p>
              Alle foto's van het speelplein vind je op onze Facebookpagina. Op Instagram neem je
              een kijkje achter de schermen bij onze animatoren.
            </p>
            <div class="actions">
              <a href="https://www.facebook.com/despeelbergvzw/photos" target="_blank" rel="noopener" class="btn btn-blue">
                <fa :icon="['fab', 'facebook-f']"></fa> Foto's op Facebook
              </a>
              <a href="https://www.instagram.com/speelpleindespeelberg/" target="_blank" rel="noopener" class="btn btn-outline">
                <fa :icon="['fab', 'instagram']"></fa> Volg ons op Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Contact -->
      <section id="contact" class="section">
        <div class="wrap">
          <div class="section-head">
            <span class="kicker kicker-light">
              <img src="@/assets/brand/icons/ball-blue.svg" alt="" />
              Contact
            </span>
            <h2 class="display section-title">Vragen? Laat iets weten!</h2>
          </div>
          <div class="grid grid-4">
            <card title="Via mail" :clickable="true" :intern="false" href="mailto:info@despeelberg.be" cta="info@despeelberg.be">
              De eenvoudigste manier om ons te bereiken.
            </card>
            <card title="Via Facebook" :clickable="true" :intern="false" href="https://www.messenger.com/t/despeelbergvzw" cta="Stuur een bericht">
              We zijn ook bereikbaar op Facebook Messenger.
            </card>
            <card title="Bellen en sms'en" :clickable="true" :intern="false" href="tel:+32478353110" cta="0478 35 31 10">
              Al onze vrijwilligers studeren nog. Spreek gerust een boodschap in als je niemand
              bereikt.
            </card>
            <card title="Brieven">
              Een brief mag altijd! Post hem naar Tomberg 21A, 8791 Beveren-Leie.
            </card>
          </div>
        </div>
      </section>
    </main>

    <Footer></Footer>
  </div>
</template>

<script>
import NavBar from "../components/NavBar";
import Slideshow from "../components/Slideshow";
import Card from "../components/Card";
import Footer from "../components/Footer";

export default {
  name: "Home",
  components: { NavBar, Slideshow, Card, Footer },
};
</script>

<style scoped>
.section {
  padding: clamp(56px, 8vw, 96px) 0;
}
.section-cream {
  background: var(--cream);
}

.section-head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: var(--space-8);
}

.kicker-light {
  color: var(--night-blue);
}

.section-title {
  font-size: clamp(28px, 7.4vw, 56px);
  color: var(--speelberg-blue);
  overflow-wrap: break-word;
}
.on-blue-title {
  color: var(--speelberg-yellow);
  margin: 12px 0 20px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
.grid-2 {
  grid-template-columns: repeat(2, 1fr);
}
.grid-4 {
  grid-template-columns: repeat(4, 1fr);
}

/* Kalender */
.kalender {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-8);
  align-items: center;
}
.dates {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.day {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-left: var(--space-8);
  border-left: 2px solid var(--paper);
}
.day dl {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.day dl div {
  display: flex;
  gap: 16px;
  align-items: baseline;
}
.day dt {
  min-width: 120px;
  font-weight: 800;
  font-size: 20px;
  color: var(--paper);
}
.day dd {
  font-style: italic;
  font-size: 18px;
}

/* Vacature */
.vacature {
  position: relative;
  background: var(--cream);
  overflow: hidden;
  padding-bottom: clamp(120px, 14vw, 170px);
}
.vacature-inner {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: var(--space-12);
}
.vacature-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  max-width: 60ch;
}
.vacature-text p {
  font-size: 19px;
}
.vacature-sticker {
  flex-shrink: 0;
  width: 168px;
  height: 168px;
  font-size: 26px;
  transform: rotate(-9deg);
}
.rainbow {
  position: absolute;
  right: 6%;
  bottom: -2px;
  width: clamp(220px, 30vw, 380px);
  height: auto;
}

/* Foto's */
.fotos {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(32px, 6vw, 80px);
  align-items: center;
}
.photos {
  position: relative;
  min-height: 380px;
}
.photos .polaroid {
  z-index: 1;
  transition: transform 0.2s ease-out;
}
.photo-a {
  position: relative;
  width: 66%;
  transform: rotate(-4deg);
}
.photo-b {
  position: absolute;
  width: 62%;
  right: 0;
  bottom: 0;
  transform: rotate(3deg);
}
/* The hovered photo pops in front of the other one. */
.photos .polaroid:hover {
  z-index: 3;
  transform: rotate(0deg) scale(1.04);
}
.fotos-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
}
.fotos-text p {
  font-size: 19px;
  max-width: 44ch;
}
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.btn-outline {
  background: transparent;
  color: var(--deep-blue);
  border-color: var(--deep-blue);
}
.btn-outline:hover {
  background: var(--deep-blue);
  color: var(--paper);
}

@media (max-width: 1000px) {
  .grid-4 {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 820px) {
  .grid,
  .grid-2,
  .kalender,
  .fotos {
    grid-template-columns: 1fr;
  }
  .day {
    padding-left: 0;
    padding-top: var(--space-8);
    border-left: 0;
    border-top: 2px solid var(--paper);
  }
  .vacature-inner {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-4);
  }
  .vacature-sticker {
    width: 132px;
    height: 132px;
    font-size: 21px;
  }
  .photos {
    min-height: 300px;
  }
}
@media (max-width: 560px) {
  .grid-4 {
    grid-template-columns: 1fr;
  }
  .day dl div {
    flex-direction: column;
    gap: 2px;
  }
}
</style>
