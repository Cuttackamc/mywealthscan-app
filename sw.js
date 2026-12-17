/* myWealthScan service worker. Generated at build time by vite.config.ts (pwaPlugin).
 * Precaches the app shell so it works offline after the first visit. Never caches or sends
 * financial data: user data lives in IndexedDB and is never requested over the network. */
const VERSION = '9b5ce1077de0'
const CACHE = `mws-${VERSION}`
const PRECACHE = ["/mywealthscan-app/","/mywealthscan-app/assets/AboutPage-CW-WTz1S.js","/mywealthscan-app/assets/AllocationCalc-WaD99V5a.js","/mywealthscan-app/assets/AllocationChart-DQCL0io3.js","/mywealthscan-app/assets/BarChart-i40e-04H.js","/mywealthscan-app/assets/BarsChart-BhzcL_4U.js","/mywealthscan-app/assets/BondsCalc-DnfO-uE3.js","/mywealthscan-app/assets/BudgetCalc-BybQkL7W.js","/mywealthscan-app/assets/BuyVsRentCalc-B-9bQ1Tx.js","/mywealthscan-app/assets/CalculatorsPage-B_3znA1h.js","/mywealthscan-app/assets/CartesianChart-BkNpOkZA.js","/mywealthscan-app/assets/CategoricalChart-BAaqHriI.js","/mywealthscan-app/assets/ClosingNote-B54lAoX2.js","/mywealthscan-app/assets/DashboardPage-BbAEUUAs.js","/mywealthscan-app/assets/DebtPayoffCalc-Bc75oDhO.js","/mywealthscan-app/assets/EmergencyCalc-Dq9HbGZo.js","/mywealthscan-app/assets/EmiCalc-B-WOPxvC.js","/mywealthscan-app/assets/EmptyState-CWg6vpZ2.js","/mywealthscan-app/assets/EpfCalc-pz0h_e0Q.js","/mywealthscan-app/assets/ExplainChip-C7JlMObD.js","/mywealthscan-app/assets/ExplainSimply-BuGgzodd.js","/mywealthscan-app/assets/FdRdCalc-5iystcXa.js","/mywealthscan-app/assets/FireCalc-D8RZUFVX.js","/mywealthscan-app/assets/FocusList-CIUebBj9.js","/mywealthscan-app/assets/GlideChart-vWBQPBqb.js","/mywealthscan-app/assets/GoalsCalc-D2ANQmvU.js","/mywealthscan-app/assets/HealthPage-BpJ8TUhn.js","/mywealthscan-app/assets/HomeLoanCalc-VcLl4lhf.js","/mywealthscan-app/assets/InsuranceCalc-WgvEpo3g.js","/mywealthscan-app/assets/LadderCalc-CabcdhwB.js","/mywealthscan-app/assets/LandingPage-KPl3Zbjx.js","/mywealthscan-app/assets/LearnPage-CFh94sLF.js","/mywealthscan-app/assets/LegalPage-DRIOIroE.js","/mywealthscan-app/assets/Legend-BrJrWK67.js","/mywealthscan-app/assets/LifeEventsPage-DTJVVrp5.js","/mywealthscan-app/assets/LineChart-ClJ28FgY.js","/mywealthscan-app/assets/LoanCostCalc-q9R5RcZf.js","/mywealthscan-app/assets/LoanPicker-B-_ktm6c.js","/mywealthscan-app/assets/MfProjectorCalc-BGxIYW4T.js","/mywealthscan-app/assets/MoneyInput-DTeeAj8s.js","/mywealthscan-app/assets/MoneyLinesChart-BugEVPZM.js","/mywealthscan-app/assets/OnboardingPage-H6km6g_y.js","/mywealthscan-app/assets/PlanPage-Bn-flWMT.js","/mywealthscan-app/assets/PlanView-W_P2pGrU.js","/mywealthscan-app/assets/PrepayCalc-OQOVgQHX.js","/mywealthscan-app/assets/PrepayChart-C1j_ubaO.js","/mywealthscan-app/assets/ProgressPage-CgbUBWwv.js","/mywealthscan-app/assets/QuickCheckPage-D-yQ7h5m.js","/mywealthscan-app/assets/ReportPage-BKy6PLH-.js","/mywealthscan-app/assets/ResultSentence-CQfNhQGU.js","/mywealthscan-app/assets/ScenarioCalc-BDzWGZY3.js","/mywealthscan-app/assets/SettingsPage-vDXK6GzF.js","/mywealthscan-app/assets/SignalChip-B1jwluqZ.js","/mywealthscan-app/assets/SipCalc-9KsG3OiU.js","/mywealthscan-app/assets/SmallSavingsCalc-CDMiw0jx.js","/mywealthscan-app/assets/StrengthCard-zDz-Nd73.js","/mywealthscan-app/assets/SwpCalc-B9nP7bTL.js","/mywealthscan-app/assets/Symbols-zTrtZZAd.js","/mywealthscan-app/assets/TaxRegimeCalc-DL89c1oR.js","/mywealthscan-app/assets/arrow-right-DM23_0gC.js","/mywealthscan-app/assets/beginner-ZT6ouop4.js","/mywealthscan-app/assets/chartStyle-CErBzXrO.js","/mywealthscan-app/assets/copy-CgJ-ZV-D.js","/mywealthscan-app/assets/exportSchema-DYqgDgG_.js","/mywealthscan-app/assets/fields-D5ifrNoY.js","/mywealthscan-app/assets/finance-BidftAzV.js","/mywealthscan-app/assets/glossary-BHweW8QH.js","/mywealthscan-app/assets/hand-heart-DIDMaVbA.js","/mywealthscan-app/assets/hi-CoA7zOO_.js","/mywealthscan-app/assets/index-BMxL-bHb.js","/mywealthscan-app/assets/index-BaBQayqM.css","/mywealthscan-app/assets/loanPlans-B9p863gM.js","/mywealthscan-app/assets/projector-WaC6mqmQ.js","/mywealthscan-app/assets/property-9XrYL_Hf.js","/mywealthscan-app/assets/protection-DjPtggDL.js","/mywealthscan-app/assets/rates-D7zTt7Aa.js","/mywealthscan-app/assets/rotate-ccw-clock-CviZ9k-S.js","/mywealthscan-app/assets/schemes-CORAH1hg.js","/mywealthscan-app/assets/search-C3oVCVFl.js","/mywealthscan-app/assets/share-2-C8ZNpD6D.js","/mywealthscan-app/assets/shareCard-y8pke7cW.js","/mywealthscan-app/assets/shell-CytaUgb7.js","/mywealthscan-app/assets/shield-check-SR8jeAjO.js","/mywealthscan-app/assets/snapshots-PZEe2L9L.js","/mywealthscan-app/assets/ta-BcJllLvW.js","/mywealthscan-app/assets/tax-pUChA6k9.js","/mywealthscan-app/assets/taxRules-BMniqXIZ.js","/mywealthscan-app/assets/tooltipContext-DSOPbST7.js","/mywealthscan-app/assets/trash-BIfB--V3.js","/mywealthscan-app/assets/useAfterFirstPaint-BaezKmoQ.js","/mywealthscan-app/assets/useCalcInputs-54DODkhH.js","/mywealthscan-app/assets/zodConfig-Lh7wzhtQ.js","/mywealthscan-app/favicon.svg","/mywealthscan-app/fonts/OFL-Fraunces.txt","/mywealthscan-app/fonts/OFL-Poppins.txt","/mywealthscan-app/fonts/fraunces-latin-600-normal.woff2","/mywealthscan-app/fonts/poppins-latin-400-normal.woff2","/mywealthscan-app/fonts/poppins-latin-500-normal.woff2","/mywealthscan-app/fonts/poppins-latin-600-normal.woff2","/mywealthscan-app/fonts/poppins-latin-ext-400-normal.woff2","/mywealthscan-app/fonts/poppins-latin-ext-500-normal.woff2","/mywealthscan-app/fonts/poppins-latin-ext-600-normal.woff2","/mywealthscan-app/icons/apple-touch-icon.png","/mywealthscan-app/icons/icon-192.png","/mywealthscan-app/icons/icon-512.png","/mywealthscan-app/icons/maskable-512.png","/mywealthscan-app/index.html","/mywealthscan-app/manifest.webmanifest"]

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k.startsWith('mws-') && k !== CACHE).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  )
})

// The page asks the waiting worker to take over when the user taps "Refresh".
self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting()
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.origin !== self.location.origin) return
  // Pages: network first (fresh deploys), fall back to the cached app shell offline.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).catch(() =>
        caches.match('/mywealthscan-app/index.html', { ignoreVary: true }).then((r) => r || Response.error()),
      ),
    )
    return
  }
  // Static files: cache first, then network (and keep a copy).
  event.respondWith(
    caches.match(req, { ignoreVary: true }).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok && res.type === 'basic') {
            const copy = res.clone()
            caches.open(CACHE).then((c) => c.put(req, copy))
          }
          return res
        }),
    ),
  )
})
