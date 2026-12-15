import { useState } from 'react';
import Link from 'next/link';
import SEOHead from '../components/SEOHead';
import Breadcrumbs from '../components/Breadcrumbs';
import CountdownBanner from '../components/CountdownBanner';
import Navbar from '../components/Navbar';
import VirtualCoffeeStore3D from '../components/VirtualCoffeeStore3D';
import FAQSection from '../components/FAQSection';
import LeadModal from '../components/LeadModal';
import Footer from '../components/Footer';

export default function WooCommerce3DStorePage() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  const faqs = [
    {
      q: 'How does a 3D storefront connect to WordPress & WooCommerce?',
      a: 'We integrate with your WooCommerce Store API / REST catalog so featured products, prices, variations, and cart actions sync cleanly without disrupting your WordPress database.',
    },
    {
      q: 'What if our current WordPress server is slow?',
      a: 'Heavy 3D assets and textures are hosted on fast cloud CDN storage alongside compressed loading so the showroom does not overload shared PHP servers. We can also assist with ongoing WordPress caching and hosting improvements.',
    },
    {
      q: 'Why not just install a WordPress 3D plugin?',
      a: 'Many generic WordPress 3D plugins load heavy uncached scripts across every page and tax PHP workers on shared hosting. An edge-delivered 3D showroom keeps your standard WordPress product pages lean while syncing seamlessly with WooCommerce checkout.',
    },
    {
      q: 'Do Stripe, PayPal, and local payment plugins keep working?',
      a: 'Yes, where supported by standard WooCommerce checkout routing—orders, taxes, shipping rules, and payment confirmations continue arriving inside your existing WooCommerce Orders screen.',
    },
    {
      q: 'Can you also maintain plugins, security, and backups for WooCommerce?',
      a: 'Yes. Through our separate Managed Website Operations service, we help maintain WooCommerce updates safely with staged testing and regular off-site backups.',
    },
  ];

  return (
    <>
      <SEOHead
        title="WooCommerce 3D Store Development & Care | ManageMyWeb"
        description="Connect a fast CDN-delivered 3D virtual showroom to your WordPress & WooCommerce store while keeping existing plugins, payment gateways, and orders intact."
        keywords="WooCommerce 3D store development, WordPress 3D storefront, WooCommerce virtual showroom, WooCommerce speed optimization"
        canonicalUrl="https://www.managemyweb.co/woocommerce-3d-store"
        showBreadcrumbs={true}
        preloadImage="/images/3d-store-poster.jpg"
        schemaData={[
          {
            '@type': 'Service',
            name: 'WooCommerce 3D Storefront Development',
            serviceType: 'WooCommerce 3D E-Commerce Development',
            provider: { '@id': 'https://www.managemyweb.co/#organization' },
            areaServed: 'Worldwide',
            description:
              'Edge-delivered interactive 3D showroom integration connected cleanly to WordPress & WooCommerce catalogs and checkout.',
          },
          {
            '@type': 'FAQPage',
            mainEntity: faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.q,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.a,
              },
            })),
          },
        ]}
      />

      <CountdownBanner onClaimDemo={() => setDemoModalOpen(true)} />
      <Navbar onOpenDemoModal={() => setDemoModalOpen(true)} />

      <main style={{ paddingTop: '40px', background: '#FBFBFD' }}>
        <section className="container" style={{ paddingBottom: '56px' }}>
          <Breadcrumbs path="/woocommerce-3d-store" currentLabel="WooCommerce 3D Store Development" />

          <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 40px auto' }}>
            <p className="apple-eyebrow" style={{ marginBottom: '8px' }}>
              WooCommerce Integration
            </p>
            <h1
              style={{
                fontSize: 'clamp(34px, 4.8vw, 50px)',
                fontWeight: 600,
                letterSpacing: '-0.035em',
                color: '#1D1D1F',
                lineHeight: 1.08,
                marginBottom: '16px',
              }}
            >
              WooCommerce 3D Store Development Built for WordPress Speed
            </h1>
            <p style={{ color: '#424245', fontSize: '17px', lineHeight: 1.6, marginBottom: '24px' }}>
              Pair a lightweight, CDN-delivered 3D showroom with your WooCommerce catalog—keeping your existing WordPress plugins, regional payment gateways, and order management intact.
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setDemoModalOpen(true)}
                className="btn-apple-blue"
                style={{ padding: '13px 26px', fontSize: '15px' }}
              >
                Request a Free 3D Demo
              </button>
              <Link href="/services/web-management" className="btn-apple-secondary" style={{ padding: '13px 24px', fontSize: '15px', color: '#1D1D1F' }}>
                Explore WordPress Support
              </Link>
            </div>
          </div>

          <VirtualCoffeeStore3D onOpenContact={() => setDemoModalOpen(true)} />
        </section>

        {/* CORE ARCHITECTURE */}
        <section style={{ padding: '64px 0', background: '#FFFFFF', borderTop: '1px solid #D2D2D7' }}>
          <div className="container" style={{ maxWidth: '960px' }}>
            <div style={{ textAlign: 'center', marginBottom: '36px' }}>
              <h2 style={{ fontSize: 'clamp(26px, 3.4vw, 36px)', fontWeight: 600, color: '#1D1D1F', marginBottom: '8px' }}>
                Edge CDN 3D Assets + Native WooCommerce Checkout
              </h2>
              <p style={{ color: '#6E6E73', fontSize: '15.5px' }}>
                Keep WordPress light while giving shoppers a responsive browser-based 3D experience.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '18px' }}>
              {[
                {
                  title: 'Offloads Heavy Assets From Shared Hosting',
                  desc: '3D geometry, compressed textures, and walkthrough media serve directly from edge CDN nodes rather than taxing your WordPress PHP workers.',
                },
                {
                  title: 'Live WooCommerce Store / REST API Sync',
                  desc: 'Pulls product titles, prices, stock status, and variations directly from WooCommerce so inventory stays accurate without duplicate product tables.',
                },
                {
                  title: 'Works With Existing Payment Plugins',
                  desc: 'Stripe, PayPal, WooPayments, and local bank/COD gateways continue handling final payment inside your standard WooCommerce checkout.',
                },
                {
                  title: 'Optional Staged Updates & Backups',
                  desc: 'Keep WordPress core and WooCommerce extensions maintained safely through off-site backups and staging checks via our optional care plan.',
                },
              ].map((item) => (
                <div key={item.title} className="apple-card" style={{ padding: '26px', borderRadius: '18px', background: '#FBFBFD' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#1D1D1F', marginBottom: '8px' }}>
                    {item.title}
                  </h3>
                  <p style={{ color: '#6E6E73', fontSize: '14px', lineHeight: 1.55, margin: 0 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PLUGIN VS CUSTOM EDGE ARCHITECTURE */}
        <section style={{ padding: '64px 0', background: '#FBFBFD', borderTop: '1px solid #D2D2D7' }}>
          <div className="container" style={{ maxWidth: '960px' }}>
            <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 32px auto' }}>
              <p className="apple-eyebrow" style={{ marginBottom: '8px' }}>
                Engineering Comparison
              </p>
              <h2 style={{ fontSize: 'clamp(25px, 3.2vw, 34px)', fontWeight: 600, color: '#1D1D1F', marginBottom: '8px' }}>
                Heavy WordPress 3D Plugins vs. Edge-Delivered 3D Storefront
              </h2>
              <p style={{ color: '#6E6E73', fontSize: '15px', lineHeight: 1.55 }}>
                How we keep WooCommerce fast, secure, and SEO-friendly without adding plugin bloat.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '20px' }}>
              <div style={{ background: '#F5F5F7', borderRadius: '20px', padding: '26px', border: '1px solid #E5E5EA' }}>
                <div style={{ fontSize: '11.5px', fontWeight: 600, color: '#6E6E73', textTransform: 'uppercase', marginBottom: '8px' }}>
                  Typical WordPress 3D Plugins
                </div>
                <h3 style={{ fontSize: '19px', fontWeight: 600, color: '#1D1D1F', marginBottom: '12px' }}>
                  Extra PHP overhead and theme script conflicts
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '9px', fontSize: '14px', color: '#424245' }}>
                  <li>• Injects large JS bundles across unrelated pages and posts</li>
                  <li>• Serves raw models from shared WordPress hosting storage</li>
                  <li>• Frequently breaks after WooCommerce or page-builder updates</li>
                  <li>• Limited control over mobile fallbacks and Core Web Vitals</li>
                </ul>
              </div>

              <div style={{ background: '#FFFFFF', borderRadius: '20px', padding: '26px', border: '2px solid #0071E3' }}>
                <div style={{ fontSize: '11.5px', fontWeight: 600, color: '#0066CC', textTransform: 'uppercase', marginBottom: '8px' }}>
                  ManageMyWeb Edge 3D Architecture
                </div>
                <h3 style={{ fontSize: '19px', fontWeight: 600, color: '#1D1D1F', marginBottom: '12px' }}>
                  Fast CDN delivery synced with WooCommerce APIs
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '9px', fontSize: '14px', color: '#1D1D1F', fontWeight: 500 }}>
                  <li>✓ Keeps your existing WordPress theme &amp; product pages untouched</li>
                  <li>✓ Streams Draco/WebP compressed assets from global edge CDN nodes</li>
                  <li>✓ Routes variations straight into your native WooCommerce checkout</li>
                  <li>✓ Pairs semantic HTML content with reduced-motion mobile fallbacks</li>
                </ul>
              </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: '32px', display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
              <Link href="/blog/shopify-and-woocommerce-storefront-architecture-2027" className="apple-link" style={{ fontSize: '15px' }}>
                Read the WooCommerce 3D architecture playbook →
              </Link>
              <Link href="/pricing" className="apple-link" style={{ fontSize: '15px' }}>
                Review project scopes &amp; quotation →
              </Link>
            </div>
          </div>
        </section>

        <FAQSection title="WooCommerce 3D Integration Questions" items={faqs} background="#F5F5F7" />
      </main>

      <Footer onOpenDemoModal={() => setDemoModalOpen(true)} />
      <LeadModal isOpen={demoModalOpen} onClose={() => setDemoModalOpen(false)} />
    </>
  );
}
