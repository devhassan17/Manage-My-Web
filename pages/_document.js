import { Html, Head, Main, NextScript } from 'next/document';

export default function Document(props) {
  const pagePath = props?.__NEXT_DATA__?.page || '';
  const isAdminRoute = pagePath === '/admin' || pagePath.startsWith('/admin/');

  return (
    <Html lang="en">
      <Head>
        {!isAdminRoute && (
          <script
            dangerouslySetInnerHTML={{
              __html: `
(function() {
  var pathname = (window.location && window.location.pathname) || '';
  if (pathname === '/admin' || pathname.indexOf('/admin/') === 0) return;

  window.dataLayer = window.dataLayer || [];
  function gtag(){window.dataLayer.push(arguments);}
  window.gtag = gtag;
  window.mmwConsent = { analytics: false, marketing: false };
  try {
    var saved = localStorage.getItem('mmw_cookie_consent');
    if (saved) {
      var parsed = JSON.parse(saved);
      window.mmwConsent.analytics = Boolean(parsed && parsed.categories && parsed.categories.analytics);
      window.mmwConsent.marketing = Boolean(parsed && parsed.categories && parsed.categories.marketing);
    }
  } catch (e) {}

  gtag('consent', 'default', {
    ad_storage: window.mmwConsent.marketing ? 'granted' : 'denied',
    ad_user_data: window.mmwConsent.marketing ? 'granted' : 'denied',
    ad_personalization: window.mmwConsent.marketing ? 'granted' : 'denied',
    analytics_storage: window.mmwConsent.analytics ? 'granted' : 'denied',
    wait_for_update: 500
  });
  gtag('js', new Date());
  gtag('config', 'G-FRZWT4PP1R', { anonymize_ip: true });

  var head = document.head || document.getElementsByTagName('head')[0];
  var gaScript = document.createElement('script');
  gaScript.async = true;
  gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-FRZWT4PP1R';
  head.appendChild(gaScript);

  var gtmScript = document.createElement('script');
  gtmScript.async = true;
  gtmScript.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-T3QGMSXW';
  head.appendChild(gtmScript);

  (function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
  })(window, document, 'clarity', 'script', 'zam6096348');
  try {
    window.clarity('consent', Boolean(window.mmwConsent && window.mmwConsent.analytics));
  } catch (e) {}
})();
`,
            }}
          />
        )}
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
