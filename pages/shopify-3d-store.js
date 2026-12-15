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

export default function Shopify3DStorePage() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  const faqs = [
    {
      q: 'Do I have to leave Shopify or change my checkout?',
      a: 'No. Your Shopify catalog, pricing, inventory counts, tax rules, and checkout flow remain inside Shopify where supported. The 3D showroom connects with your storefront catalog via Shopify Storefront APIs or theme integration.',
    },
    {
      q: 'Do I need Shopify Plus to add a 3D virtual store?',
      a: 'No. Standard Shopify plans provide Storefront API access and cart/checkout handoff capabilities needed to run an interactive browser-based 3D showroom alongside your theme.',
    },
    {
      q: 'What are the integration limits to keep in mind on Shopify?',
      a: 'Standard variants, cart permalinks, and Shop Pay / Apple Pay work smoothly through Shopify checkout handoff. Heavily custom third-party cart drawer apps or complex subscription bundles may require tailored scoping during the prototype stage.',
    },
    {
      q: 'Does a 3D Shopify storefront hurt mobile page speed or Google SEO?',
      a: 'Your standard Shopify collection and product pages remain unaffected. When visitors open the 3D showroom, compressed assets load from an edge CDN with semantic HTML copy and static preview fallbacks so mobile devices stay responsive and crawlable.',
    },
    {
      q: 'How do we test our own Shopify products in 3D first?',
      a: 'Share your Shopify store URL and 2 or 3 featured products to request a working 3D browser prototype before discussing a full implementation quote.',
    },
  ];

  const deploymentModels = [
    {
      model: 'Dedicated Showroom Route (/3d-store or subdomain)',
      bestFor: 'Brands keeping classic Shopify collections fast for search while offering a flagship 3D room',
      speedImpact: 'Zero impact on existing Shopify Liquid product & collection pages',
      checkout: 'Live Storefront API cart + native Shopify / Shop Pay checkout',
    },
    {
      model: 'Homepage Preview Card → Interactive Launch',
      bestFor: 'DTC brands introducing first-time visitors to the 3D experience without slowing LCP',
      speedImpact: 'Lightweight compressed poster loads first; 3D loads only on click',
      checkout: 'Routes straight to Shopify cart with synced variant stock',
    },
    {
      model: 'Focused 3D Product Drop Microsite',
      bestFor: 'Seasonal capsules, sneaker drops, or paid social campaigns (5–15 hero SKUs)',
      speedImpact: 'Ultra-light single-room bundle optimized for mobile ad clicks',
      checkout: 'Direct Shopify checkout permalink or Storefront API handoff',
    },
  ];

  return (
    <>
      <SEOHead
        title="Shopify 3D Store Development & Integration | ManageMyWeb"
        description="Add a fast browser-based 3D virtual store to your existing Shopify catalog, variants, and Shop Pay checkout. Explore architecture options or request a demo."
        keywords="Shopify 3D store development, add 3D store to Shopify, Shopify 3D virtual showroom, Shopify Storefront API 3D, interactive Shopify store"
        canonicalUrl="https://www.managemyweb.co/shopify-3d-store"
        showBreadcrumbs={true}
        preloadImage="/images/3d-store-poster.jpg"
        schemaData={[
          {
            '@type': 'Service',
            name: 'Shopify 3D Storefront Development',
            serviceType: 'Shopify 3D E-Commerce Development',
            provider: { '@id': 'https://www.managemyweb.co/#organization' },
            areaServed: 'Worldwide',
            description:
              'Custom browser-based 3D storefront integration built for Shopify catalogs, variant selection, and native Shopify checkout routing.',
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
          <Breadcrumbs path="/shopify-3d-store" currentLabel="Shopify 3D Store Development" />

          <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 40px auto' }}>
            <p className="apple-eyebrow" style={{ marginBottom: '8px' }}>
              Shopify Integration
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
              Shopify 3D Store Development Without Replacing Your Backend
            </h1>
            <p style={{ color: '#424245', fontSize: '17px', lineHeight: 1.6, marginBottom: '24px' }}>
              Connect an interactive browser-based 3D showroom directly to your Shopify products, variants, and native checkout—keeping your existing inventory, apps, and order fulfillment running smoothly.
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
              <Link href="/pricing" className="btn-apple-secondary" style={{ padding: '13px 24px', fontSize: '15px', color: '#1D1D1F' }}>
                Get a Custom Quote
              </Link>
            </div>
          </div>

          <VirtualCoffeeStore3D onOpenContact={() => setDemoModalOpen(true)} />
        </section>

        {/* ARCHITECTURE CAPABILITIES */}
        <section style={{ padding: '64px 0', background: '#FFFFFF', borderTop: '1px solid #D2D2D7' }}>
          <div className="container" style={{ maxWidth: '960px' }}>
            <div style={{ textAlign: 'center', marginBottom: '36px' }}>
              <h2 style={{ fontSize: 'clamp(26px, 3.4vw, 36px)', fontWeight: 600, color: '#1D1D1F', marginBottom: '8px' }}>
                How Shopify Catalog &amp; Checkout Integration Works
              </h2>
              <p style={{ color: '#6E6E73', fontSize: '15.5px' }}>
                Your Shopify admin stays the single source of truth for stock, variants, discounts, and orders.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '18px' }}>
              {[
                {
                  title: 'Shopify Storefront API Sync',
                  desc: 'Featured titles, live prices, stock availability, and size or color variants stay synced directly from your Shopify catalog without manual double-entry.',
                },
                {
                  title: 'Native Shopify Cart & Express Checkout',
                  desc: 'When visitors pick products in 3D, selections pass into your Shopify checkout flow supporting Shop Pay, Apple Pay, Google Pay, and card gateways.',
                },
                {
                  title: 'Coexists With Standard Collection Pages',
                  desc: 'Keep your existing Liquid theme templates intact for organic search and rapid SKU filtering while giving visitors a clear entry into the 3D showroom.',
                },
                {
                  title: 'Honest Scope & App Compatibility Check',
                  desc: 'Before any full build, we inspect third-party bundle, subscription, or cart-drawer apps so checkout handoff behaves reliably on real devices.',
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

        {/* THREE DEPLOYMENT OPTIONS */}
        <section style={{ padding: '64px 0', background: '#FBFBFD', borderTop: '1px solid #D2D2D7' }}>
          <div className="container" style={{ maxWidth: '960px' }}>
            <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 32px auto' }}>
              <p className="apple-eyebrow" style={{ marginBottom: '8px' }}>
                Deployment Patterns
              </p>
              <h2 style={{ fontSize: 'clamp(26px, 3.4vw, 36px)', fontWeight: 600, color: '#1D1D1F', marginBottom: '8px' }}>
                Three Ways to Add a 3D Storefront to Shopify
              </h2>
              <p style={{ color: '#6E6E73', fontSize: '15px', lineHeight: 1.55 }}>
                Pick the integration model that protects your theme speed while matching your catalog size and campaign goals.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {deploymentModels.map((row) => (
                <div
                  key={row.model}
                  className="apple-card"
                  style={{ padding: '24px', borderRadius: '18px', background: '#FFFFFF' }}
                >
                  <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#1D1D1F', marginBottom: '10px' }}>
                    {row.model}
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', fontSize: '13.5px', color: '#424245', lineHeight: 1.5 }}>
                    <div>
                      <strong style={{ color: '#1D1D1F', display: 'block', marginBottom: '2px' }}>Best For</strong>
                      {row.bestFor}
                    </div>
                    <div>
                      <strong style={{ color: '#1D1D1F', display: 'block', marginBottom: '2px' }}>Mobile Speed Impact</strong>
                      {row.speedImpact}
                    </div>
                    <div>
                      <strong style={{ color: '#1D1D1F', display: 'block', marginBottom: '2px' }}>Checkout Routing</strong>
                      {row.checkout}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MOBILE SPEED, SEO & QA */}
        <section style={{ padding: '64px 0', background: '#FFFFFF', borderTop: '1px solid #D2D2D7' }}>
          <div className="container" style={{ maxWidth: '960px' }}>
            <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 32px auto' }}>
              <h2 style={{ fontSize: 'clamp(25px, 3.2vw, 34px)', fontWeight: 600, color: '#1D1D1F', marginBottom: '8px' }}>
                Shopify Mobile Speed, SEO &amp; QA Standards
              </h2>
              <p style={{ color: '#6E6E73', fontSize: '15px', lineHeight: 1.55 }}>
                We engineer Shopify 3D builds so your organic rankings and mobile Core Web Vitals stay healthy after launch.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
              {[
                {
                  title: 'Curated Hero SKUs (10–30 Items)',
                  desc: 'Instead of forcing a huge catalog into a heavy 3D warehouse, we showcase your top-margin products and bundles while linking cleanly to standard Shopify collections.',
                },
                {
                  title: 'Compressed glTF/GLB Over Edge CDN',
                  desc: '3D meshes and textures are Draco/WebP compressed and cached on edge CDN nodes so cellular mobile visitors never stall on unoptimized assets.',
                },
                {
                  title: 'Indexable HTML & Fallback Modes',
                  desc: 'Headings, product descriptions, FAQs, and links live in standard HTML outside the canvas, paired with reduced-motion and low-power static preview support.',
                },
              ].map((item) => (
                <div key={item.title} className="apple-card" style={{ padding: '24px', borderRadius: '18px', background: '#FBFBFD' }}>
                  <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#1D1D1F', marginBottom: '8px' }}>
                    {item.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: '14px', color: '#424245', lineHeight: 1.55 }}>{item.desc}</p>
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '32px', display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
              <Link href="/blog/can-you-add-a-3d-store-to-shopify" className="apple-link" style={{ fontSize: '15px' }}>
                Read our step-by-step Shopify 3D guide →
              </Link>
              <Link href="/3d-store-examples" className="apple-link" style={{ fontSize: '15px' }}>
                Browse 3D showroom examples →
              </Link>
            </div>
          </div>
        </section>

        <FAQSection title="Shopify 3D Store Questions" items={faqs} background="#F5F5F7" />
      </main>

      <Footer onOpenDemoModal={() => setDemoModalOpen(true)} />
      <LeadModal isOpen={demoModalOpen} onClose={() => setDemoModalOpen(false)} />
    </>
  );
}
