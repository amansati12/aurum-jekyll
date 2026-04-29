---
layout: default
title: "Exclusive Offers"
description: "Limited-time exclusive deals and bundles from Aurum Bites."
permalink: /offers/
---

{% include page-header.html
   label="Limited Time"
   title="Exclusive <span class='text-gold'>Offers</span>"
   subtitle="Curated deals that don't last forever. Act fast."
   image="https://images.unsplash.com/photo-1554679665-f5537f187268?w=1920&q=80"
%}

<section class="section-pad">
  <div class="container">

    <!-- Flash Sale Banner -->
    <div class="reveal" style="background:linear-gradient(135deg,var(--brown-deep),var(--charcoal));border:1px solid rgba(201,168,76,0.3);border-radius:var(--radius-md);padding:3rem;margin-bottom:3rem;text-align:center;">
      <span class="section-label">Flash Sale — Ends Soon</span>
      <h2 class="mb-3">30% Off <span class="text-gold">All Burgers</span></h2>
      <p class="mb-3">Use code <strong style="color:var(--gold);font-size:1.1rem;letter-spacing:0.1em;">ROYAL30</strong> at checkout</p>
      <div data-countdown="2026-06-01T23:59:59"></div>
    </div>

    <!-- Offer Cards -->
    <div class="row g-4">
      <div class="col-lg-6 reveal reveal-delay-1">
        <div class="offer-card" style="min-height:360px;">
          <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&q=80" alt="Feast Bundle" class="offer-card-bg" loading="lazy">
          <div class="offer-card-overlay"></div>
          <div class="offer-card-content">
            <div class="offer-tag">Save ₹698</div>
            <div class="offer-title">The Grand Feast Bundle</div>
            <div class="offer-desc">Royal Stack + Truffle Fries + Gold Leaf Shake + Fondant</div>
            <div style="font-family:var(--font-display);font-size:1rem;color:var(--gray-mid);text-decoration:line-through;margin-bottom:0.25rem;">₹2,046</div>
            <div style="font-family:var(--font-display);font-size:2rem;font-weight:700;color:var(--gold);margin-bottom:1rem;">₹1,348</div>
            <a href="https://wa.me/{{ site.brand.whatsapp }}?text=Hi!%20I'd%20like%20to%20order%20the%20Grand%20Feast%20Bundle"
               class="btn-luxury" target="_blank"><span>Claim via WhatsApp</span></a>
          </div>
        </div>
      </div>

      <div class="col-lg-6 reveal reveal-delay-2">
        <div class="offer-card" style="min-height:360px;">
          <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&q=80" alt="Pizza Night" class="offer-card-bg" loading="lazy">
          <div class="offer-card-overlay"></div>
          <div class="offer-card-content">
            <div class="offer-tag">Pizza Night</div>
            <div class="offer-title">Buy 2 Get 1 Free</div>
            <div class="offer-desc">Any three pizzas from our woodfire range</div>
            <div style="font-family:var(--font-display);font-size:2rem;font-weight:700;color:var(--gold);margin-bottom:1rem;">Free Pizza!</div>
            <a href="{{ '/menu/' | relative_url }}" class="btn-luxury"><span>Order Pizzas</span></a>
          </div>
        </div>
      </div>

      <div class="col-md-6 col-lg-4 reveal reveal-delay-1">
        <div class="glass-card h-100">
          <div style="font-size:2rem;color:var(--gold);margin-bottom:1rem;"><i class="bi bi-clock"></i></div>
          <div class="offer-tag" style="margin-bottom:0.75rem;">Happy Hours</div>
          <h4 class="text-white mb-2">3 PM – 6 PM Daily</h4>
          <p style="font-size:0.875rem;margin-bottom:1.5rem;">20% off all beverages. Cold brew, milkshakes, and specialty drinks.</p>
          <a href="{{ '/menu/' | relative_url }}" class="btn-outline-gold">Explore Drinks</a>
        </div>
      </div>

      <div class="col-md-6 col-lg-4 reveal reveal-delay-2">
        <div class="glass-card h-100">
          <div style="font-size:2rem;color:var(--gold);margin-bottom:1rem;"><i class="bi bi-calendar-heart"></i></div>
          <div class="offer-tag" style="margin-bottom:0.75rem;">Weekends Only</div>
          <h4 class="text-white mb-2">Chef's Tasting Menu</h4>
          <p style="font-size:0.875rem;margin-bottom:1.5rem;">An intimate 7-course premium tasting experience. Saturday & Sunday, 7–10 PM.</p>
          <div style="font-family:var(--font-display);font-size:1.4rem;color:var(--gold);margin-bottom:1rem;">₹2,499 / person</div>
          <a href="{{ '/contact/' | relative_url }}" class="btn-outline-gold">Reserve Table</a>
        </div>
      </div>

      <div class="col-md-6 col-lg-4 reveal reveal-delay-3">
        <div class="glass-card h-100">
          <div style="font-size:2rem;color:var(--gold);margin-bottom:1rem;"><i class="bi bi-envelope-heart"></i></div>
          <div class="offer-tag" style="margin-bottom:0.75rem;">Members Only</div>
          <h4 class="text-white mb-2">Inner Circle Perks</h4>
          <p style="font-size:0.875rem;margin-bottom:1.5rem;">Subscribe to our newsletter and get a complimentary dessert on your first visit + 10% off every order.</p>
          <a href="#footer" class="btn-outline-gold">Join Now</a>
        </div>
      </div>
    </div>

  </div>
</section>
