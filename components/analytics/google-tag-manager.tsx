import Script from "next/script"
import { CONSENT_STORAGE_KEY } from "@/lib/analytics/consent"
import { AnalyticsRouteTracker } from "./analytics-route-tracker"

const GTM_ID_PATTERN = /^GTM-[A-Z0-9]+$/i

function getValidatedGtmId(): string | null {
  const raw = process.env.NEXT_PUBLIC_GTM_ID?.trim()
  if (!raw || !GTM_ID_PATTERN.test(raw)) return null
  return raw
}

/**
 * Inicializa Google Consent Mode v2 (default = denied) ANTES do carregamento do GTM,
 * restaura preferências salvas pelo visitante se já houver decisão registrada,
 * e carrega o contêiner oficial do Google Tag Manager sem bloquear renderização
 * e sem inserir iframes no conteúdo.
 */
export function GoogleTagManager() {
  const gtmId = getValidatedGtmId()

  const consentBootstrapScript = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){window.dataLayer.push(arguments);}
    window.gtag = window.gtag || gtag;

    gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
      functionality_storage: 'granted',
      security_storage: 'granted',
      wait_for_update: 500
    });
    gtag('set', 'url_passthrough', true);
    gtag('set', 'ads_data_redaction', true);

    try {
      var rawConsent = window.localStorage.getItem('${CONSENT_STORAGE_KEY}');
      if (rawConsent) {
        var parsed = JSON.parse(rawConsent);
        if (typeof parsed.analytics === 'boolean' && typeof parsed.marketing === 'boolean') {
          gtag('consent', 'update', {
            ad_storage: parsed.marketing ? 'granted' : 'denied',
            ad_user_data: parsed.marketing ? 'granted' : 'denied',
            ad_personalization: parsed.marketing ? 'granted' : 'denied',
            analytics_storage: parsed.analytics ? 'granted' : 'denied',
            functionality_storage: 'granted',
            security_storage: 'granted'
          });
        }
      }
    } catch (e) {}
  `

  return (
    <>
      <Script
        id="zuse-consent-mode-v2"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: consentBootstrapScript }}
      />

      {gtmId && (
        <Script
          id="zuse-gtm-loader"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`,
          }}
        />
      )}

      <AnalyticsRouteTracker />
    </>
  )
}
