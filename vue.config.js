module.exports = {
  pwa: {
    workboxOptions: {
      // Activate a new service worker as soon as it is installed,
      // so visitors get a new deploy without closing every tab first.
      skipWaiting: true,
      clientsClaim: true
    }
  }
}
