import Vue from 'vue'
import VueRouter from 'vue-router'
import Home from '../views/Home.vue'
import InfoOuders from '../views/InfoOuders.vue'
import InfoAnimatoren from '../views/InfoAnimatoren.vue'
import Pit from '../views/Pit.vue'
import Visie from '../views/Visie.vue'
import Vacature from '../views/Vacature.vue'
// import Corona from '../views/Corona.vue'
import ErrorPage from '../views/ErrorPage.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: {
      title: 'Speelplein De Speelberg vzw | Speelplein in Beveren-Leie (Waregem)',
      description: 'Speelplein De Speelberg in Beveren-Leie (Waregem): kinderen van 3 tot 15 jaar spelen er tijdens de zomervakantie naar hartenlust. Info over inschrijvingen, prijzen en animator worden.'
    }
  },
  {
    path: '/ouders',
    name: 'Info voor ouders',
    component: InfoOuders,
    meta: {
      title: 'Info voor ouders | Speelplein De Speelberg vzw',
      description: 'Alles wat ouders moeten weten over Speelplein De Speelberg in Beveren-Leie: ligging, voor wie, hoe een dag eruitziet en wat het kost.'
    }
  },
  {
    path: '/animatoren',
    name: 'Info voor animatoren',
    component: InfoAnimatoren,
    meta: {
      title: 'Animator worden | Speelplein De Speelberg vzw',
      description: 'Word animator op Speelplein De Speelberg in Beveren-Leie! Vanaf 16 jaar ben je welkom, met of zonder attest. Ontdek hoe je ons team versterkt.'
    }
  },
  {
    path: '/pit',
    name: 'De PIT',
    component: Pit,
    meta: {
      title: 'De PIT | Speelplein De Speelberg vzw',
      description: 'De PIT is de stuurgroep van Speelplein De Speelberg: gedreven animatoren die het hele jaar door alles regelen om het speelplein mogelijk te maken.'
    }
  },
  {
    path: '/visie',
    name: 'Onze visie',
    component: Visie,
    meta: {
      title: 'Onze visie | Speelplein De Speelberg vzw',
      description: 'De visie van Speelplein De Speelberg: intens spelen, laagdrempelig, vrij en avontuurlijk. Een speelplein voor en door jongeren in Beveren-Leie.'
    }
  },
  {
    path: '/vacature',
    name: 'Vacature hoofdanimator',
    component: Vacature,
    meta: {
      title: 'Vacature hoofdanimator | Speelplein De Speelberg vzw',
      description: 'Vacature: hoofdanimator voor de zomerwerking van Speelplein De Speelberg in Beveren-Leie. Betaalde job (€14,50 per uur) in een enthousiast team.'
    }
  },
  // {
  //   path: '/coronavirus',
  //   name: 'Maatregelen coronavirus',
  //   component: Corona,
  //   meta: {
  //     title: 'Coronamaatregelen | Speelplein De Speelberg vzw'
  //   }
  // },
  {
    path: '*',
    component: ErrorPage,
    meta: {
      title: 'Pagina niet gevonden | Speelplein De Speelberg vzw',
      noindex: true
    }

  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes,
  scrollBehavior (to) {
    if (to.hash) {
      // Wait for the home page to render before scrolling to a section.
      return new Promise(resolve => {
        setTimeout(() => resolve({ selector: to.hash, offset: { x: 0, y: 88 } }), 50)
      })
    }
    return { x: 0, y: 0 }
  }
})

const SITE_URL = 'https://despeelberg.be'
const DEFAULT_DESCRIPTION = routes[0].meta.description

// Set a <meta> or <link> tag in the head, creating it if it does not exist yet.
function setHeadTag (tag, keyAttr, key, valueAttr, value) {
  let el = document.head.querySelector(`${tag}[${keyAttr}="${key}"]`)
  if (!el) {
    el = document.createElement(tag)
    el.setAttribute(keyAttr, key)
    document.head.appendChild(el)
  }
  el.setAttribute(valueAttr, value)
}

router.beforeEach((to, from, next) => {
  const title = to.meta.title
  const description = to.meta.description || DEFAULT_DESCRIPTION
  const url = SITE_URL + (to.path === '/' ? '/' : to.path.replace(/\/$/, ''))

  document.title = title
  setHeadTag('meta', 'name', 'description', 'content', description)
  setHeadTag('meta', 'name', 'robots', 'content', to.meta.noindex ? 'noindex, follow' : 'index, follow')
  setHeadTag('link', 'rel', 'canonical', 'href', url)
  setHeadTag('meta', 'property', 'og:title', 'content', title)
  setHeadTag('meta', 'property', 'og:description', 'content', description)
  setHeadTag('meta', 'property', 'og:url', 'content', url)
  next()
})

export default router
