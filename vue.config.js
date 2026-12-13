module.exports = {
  // Source maps are only useful for debugging; don't publish them.
  productionSourceMap: false,
  pwa: {
    name: 'Speelplein De Speelberg',
    themeColor: '#1A6AC1',
    msTileColor: '#1A6AC1',
    manifestOptions: {
      short_name: 'De Speelberg',
      background_color: '#1A6AC1',
      icons: [
        { src: './icons/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: './icons/icon-512.png', sizes: '512x512', type: 'image/png' }
      ]
    },
    // Point the plugin's default icon tags at files that exist (it otherwise links to /img/icons/...).
    iconPaths: {
      favicon32: 'icons/icon-32.png',
      favicon16: 'icons/icon-32.png',
      appleTouchIcon: 'icons/icon-180.png',
      maskIcon: 'favicon.svg',
      msTileImage: 'icons/icon-192.png'
    },
    workboxOptions: {
      // Activate a new service worker as soon as it is installed,
      // so visitors get a new deploy without closing every tab first.
      skipWaiting: true,
      clientsClaim: true
    }
  }
}
