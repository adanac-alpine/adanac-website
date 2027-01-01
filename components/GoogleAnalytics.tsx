import Script from 'next/script'

export const GTM_ID = 'GTM-WP2HNL7Z'

// Runs before Google's code, so these limits apply from the first page view:
// advertising uses stay off, and the analytics cookies are deleted when the browser closes.
const setup = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'granted'
});
gtag('set', {
  cookie_expires: 0,
  allow_google_signals: false,
  allow_ad_personalization_signals: false
});
dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
`

/** Google Tag Manager, which loads Google Analytics. Live site only, so previews don't count as visits. */
export default function GoogleAnalytics() {
  if (process.env.VERCEL_ENV !== 'production') return null

  return (
    <>
      <Script id="google-analytics-setup" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: setup }} />
      <Script
        id="google-tag-manager"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
      />
    </>
  )
}
