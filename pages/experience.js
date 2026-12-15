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

export default function ExperiencePage() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  const faqs = [
    {
      q: 'What am I viewing on this 3D store demo page?',
      a: 'You can watch the 34-second walkthrough video right here or launch the live interactive browser showroom in a new tab to walk around shelves, inspect items, and test mobile controls firsthand.',
    },
    {
      q: 'Does the interactive 3D store work on phones without downloading an app?',
      a: 'Yes. It runs directly inside iOS Safari, Android Chrome, and desktop browsers with compressed assets and a one-tap low-power static preview toggle for older devices.',
    },
    {
      q: 'How can I test a 3D demo featuring my own products?',
      a: 'Click "Request a Free 3D Demo" and share your existing Shopify, WooCommerce, or custom store link with 2 or 3 signature products. We build a working preview you can open on your own phone before discussing a quote.',
    },
  ];

  return (
    <>
      <SEOHead
        title="Live 3D Online Store Demo & Walkthrough | ManageMyWeb"
        description="Watch our 34-second walkthrough or open the live interactive 3D e-commerce store demo in Chrome or Safari. Explore controls, speed fallbacks, and request yours."
        keywords="live 3D online store demo, 3D ecommerce website example, 360 virtual store walkthrough, interactive 3D store demo, ManageMyWeb"
        canonicalUrl="https://www.managemyweb.co/experience"
        showBreadcrumbs={true}
        preloadImage="/images/3d-store-poster.jpg"
        schemaData={[
          {
            '@type': 'VideoObject',
            name: '30-Second Walkthrough: How a 3D Online Store Works',
            description:
              'See how customers walk inside a 3D online store on their phone or laptop, inspect products on virtual shelves, and route into checkout without downloading an app.',
            thumbnailUrl: [
              'https://www.managemyweb.co/images/3d-store-poster.jpg',
              'https://www.managemyweb.co/images/og-cover.png',
            ],
            uploadDate: '2026-12-15T00:00:00+00:00',
            duration: 'PT34S',
            contentUrl: 'https://www.managemyweb.co/videos/3d-store-preview.mp4',
            embedUrl: 'https://www.managemyweb.co/experience',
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

      <main style={{ background: '#FBFBFD' }}>
        {/* HERO WALKTHROUGH VIEWER */}
        <section style={{ paddingTop: '36px', paddingBottom: '56px' }}>
          <div className="container">
            <Breadcrumbs path="/experience" currentLabel="Live 3D Store Demo" />

            <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 30px auto' }}>
              <p className="apple-eyebrow" style={{ marginBottom: '8px' }}>
                Interactive Browser Preview
              </p>
              <h1
                style={{
                  fontSize: 'clamp(32px, 4.6vw, 50px)',
                  fontWeight: 600,
                  letterSpacing: '-0.035em',
                  color: '#1D1D1F',
                  lineHeight: 1.08,
                  marginBottom: '14px',
                }}
              >
                Live 3D E-Commerce Store Demo &amp; Walkthrough
              </h1>
              <p style={{ color: '#424245', fontSize: '16.5px', lineHeight: 1.6, marginBottom: '22px' }}>
                Watch the 34-second walkthrough below or launch the live interactive 3D showroom directly in your browser—no app download or VR headset required.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <a
                  href="https://crazy-3d-website-idea.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-apple-blue"
                  style={{ padding: '12px 24px', fontSize: '14.5px' }}
                >
                  Launch Live Interactive 3D Demo ↗
                </a>
                <button
                  type="button"
                  onClick={() => setDemoModalOpen(true)}
                  className="btn-apple-dark"
                  style={{ padding: '12px 24px', fontSize: '14.5px' }}
                >
                  Request a Free Demo With Your Products
                </button>
              </div>
            </div>

            <div className="container-wide" style={{ padding: 0 }}>
              <VirtualCoffeeStore3D onOpenContact={() => setDemoModalOpen(true)} />
            </div>
          </div>
        </section>

        {/* WHAT TO TEST INSIDE THE 3D DEMO */}
        <section style={{ padding: '64px 0', background: '#FFFFFF', borderTop: '1px solid #D2D2D7', borderBottom: '1px solid #D2D2D7' }}>
          <div className="container" style={{ maxWidth: '980px' }}>
            <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 36px auto' }}>
              <p className="apple-eyebrow" style={{ marginBottom: '8px' }}>
                Demo Guide
              </p>
              <h2 style={{ fontSize: 'clamp(26px, 3.4vw, 36px)', fontWeight: 600, color: '#1D1D1F', marginBottom: '10px' }}>
                What You Can Test Inside the Live 3D Showroom
              </h2>
              <p style={{ color: '#6E6E73', fontSize: '15.5px', lineHeight: 1.55 }}>
                Try opening the interactive demo on both desktop and mobile to check navigation flow, loading behavior, and product presentation.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '18px' }}>
              {[
                {
                  title: '1. Walkable Shelves & Hotspots',
                  desc: 'Move naturally between curated shelves and tap hero products to inspect packaging, proportions, and item highlights without hunting through dropdown menus.',
                },
                {
                  title: '2. Brand Story Right Beside Items',
                  desc: 'See how sourcing proof, materials, and product context sit inside the room where buyers actually look instead of being buried in footer links.',
                },
                {
                  title: '3. Desktop & Mobile Controls',
                  desc: 'Navigate with mouse drag/click on desktop or intuitive single-tap and swipe gestures on iOS Safari and Android Chrome—plus low-power static preview mode.',
                },
                {
                  title: '4. Existing Cart & Checkout Handoff',
                  desc: 'In production builds, every hotspot connects to your existing Shopify, WooCommerce, or custom product feed so inventory, variants, and payments stay unified.',
                },
              ].map((card) => (
                <div key={card.title} className="apple-card" style={{ padding: '24px', borderRadius: '18px', background: '#FBFBFD' }}>
                  <h3 style={{ fontSize: '17.5px', fontWeight: 600, color: '#1D1D1F', marginBottom: '8px' }}>
                    {card.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: '14px', color: '#424245', lineHeight: 1.58 }}>
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PLATFORM INTEGRATION & NEXT STEPS */}
        <section style={{ padding: '64px 0', background: '#FBFBFD', borderBottom: '1px solid #D2D2D7' }}>
          <div className="container" style={{ maxWidth: '960px' }}>
            <div style={{ textAlign: 'center', maxWidth: '660px', margin: '0 auto 32px auto' }}>
              <h2 style={{ fontSize: 'clamp(24px, 3.2vw, 34px)', fontWeight: 600, color: '#1D1D1F', marginBottom: '8px' }}>
                Explore How This Connects to Your Platform
              </h2>
              <p style={{ color: '#6E6E73', fontSize: '15px', lineHeight: 1.55 }}>
                Keep your existing backend, payment gateways, and SEO pages while adding a tailored 3D showroom for your flagship products.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
              {[
                {
                  href: '/shopify-3d-store',
                  title: 'Shopify 3D Integration',
                  desc: 'Sync variants via Shopify Storefront API and keep native Shop Pay checkout.',
                },
                {
                  href: '/woocommerce-3d-store',
                  title: 'WooCommerce 3D Integration',
                  desc: 'Serve fast 3D assets from edge CDN while keeping WordPress orders and gateways.',
                },
                {
                  href: '/3d-store-examples',
                  title: 'Examples by Industry',
                  desc: 'See showroom concepts for coffee, fashion, skincare, watches, electronics & decor.',
                },
                {
                  href: '/pricing',
                  title: 'Scopes & Custom Quote',
                  desc: 'Compare Starter 3D Storefront, Full Flagship, and optional monthly care scopes.',
                },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="apple-card apple-card-interactive"
                  style={{
                    padding: '22px',
                    borderRadius: '16px',
                    background: '#FFFFFF',
                    textDecoration: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '10px',
                  }}
                >
                  <div>
                    <h3 style={{ fontSize: '16.5px', fontWeight: 600, color: '#1D1D1F', marginBottom: '6px' }}>
                      {item.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: '13.5px', color: '#6E6E73', lineHeight: 1.5 }}>
                      {item.desc}
                    </p>
                  </div>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: '#0066CC' }}>Explore →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <FAQSection title="3D Store Demo Questions" items={faqs} background="#F5F5F7" />
      </main>

      <Footer onOpenDemoModal={() => setDemoModalOpen(true)} />

      <LeadModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        initialCategory="Fashion, Apparel & Footwear"
      />
    </>
  );
}
