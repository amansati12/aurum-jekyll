---
layout: default
title: "Luxury Gourmet Fast Food"
description: "Where speed meets sophistication. Mumbai's most luxurious fast food — gourmet burgers, artisan pizzas, premium bites served in minutes."
permalink: /
---

<!-- ══════════════════════════════════
     HERO
═══════════════════════════════════ -->
<section id="hero">
  <div class="hero-bg"></div>
  <div class="hero-grain"></div>

  <div class="container hero-content">
    <div class="row align-items-center min-vh-100 py-5">
      <div class="col-lg-7">

        <div class="hero-eyebrow">Est. {{ site.brand.founded }} &nbsp;·&nbsp; {{ site.brand.city }}</div>

        <h1 class="hero-title">
          Fast Food,
          <span class="accent">Reimagined</span>
          for Luxury
        </h1>

        <p class="hero-desc">
          We fuse the speed of street food with the refinement of fine dining.
          Every ingredient is sourced. Every bite is composed. Every moment is golden.
        </p>

        <div class="d-flex flex-wrap gap-3">
          <a href="{{ '/menu/' | relative_url }}" class="btn-luxury">
            <span><i class="bi bi-grid me-2"></i>Explore Menu</span>
          </a>
          <a href="{{ '/signature/' | relative_url }}" class="btn-outline-gold">Our Signature Collection</a>
        </div>

        <div class="hero-stats">
          <div>
            <div class="hero-stat-num">127+</div>
            <div class="hero-stat-label">Premium Items</div>
          </div>
          <div>
            <div class="hero-stat-num">4.9★</div>
            <div class="hero-stat-label">Avg Rating</div>
          </div>
          <div>
            <div class="hero-stat-num">50K+</div>
            <div class="hero-stat-label">Happy Patrons</div>
          </div>
        </div>

      </div>

      <div class="col-lg-5 d-none d-lg-flex justify-content-end">
        <div style="position:relative;">
          <div style="width:380px;height:440px;border-radius:24px;overflow:hidden;box-shadow:var(--shadow-gold-strong);">
            <img src="https://images.unsplash.com/photo-1550547660-d9450f859349?w=760&q=80"
                 alt="Gourmet Burger" style="width:100%;height:100%;object-fit:cover;" loading="eager">
          </div>
          <div class="glass-card" style="position:absolute;bottom:-1.5rem;left:-2rem;padding:1.25rem 1.5rem;min-width:200px;">
            <div style="font-family:var(--font-accent);font-size:0.6rem;letter-spacing:0.2em;color:var(--gold);text-transform:uppercase;">Today's Feature</div>
            <div style="font-family:var(--font-display);font-size:1.1rem;color:var(--white);margin:0.25rem 0;">The Royal Stack</div>
            <div style="font-family:var(--font-display);font-size:1.4rem;font-weight:700;color:var(--gold);">₹849</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="hero-scroll-hint">
    <div class="scroll-line"></div>
    <span>Scroll</span>
  </div>
</section>

<!-- ══════════════════════════════════
     TICKER
═══════════════════════════════════ -->
<div class="about-strip">
  <div class="ticker-track">
    <div class="ticker-item"><span class="dot"></span>Wagyu Beef Burgers</div>
    <div class="ticker-item"><span class="dot"></span>Truffle Fries</div>
    <div class="ticker-item"><span class="dot"></span>Artisan Woodfire Pizza</div>
    <div class="ticker-item"><span class="dot"></span>Gold Leaf Milkshakes</div>
    <div class="ticker-item"><span class="dot"></span>Saffron Wraps</div>
    <div class="ticker-item"><span class="dot"></span>Premium Cold Brew</div>
    <div class="ticker-item"><span class="dot"></span>Chef's Secret Sauce</div>
    <div class="ticker-item"><span class="dot"></span>Daily Fresh Bread</div>
    <!-- Duplicate for seamless loop -->
    <div class="ticker-item"><span class="dot"></span>Wagyu Beef Burgers</div>
    <div class="ticker-item"><span class="dot"></span>Truffle Fries</div>
    <div class="ticker-item"><span class="dot"></span>Artisan Woodfire Pizza</div>
    <div class="ticker-item"><span class="dot"></span>Gold Leaf Milkshakes</div>
    <div class="ticker-item"><span class="dot"></span>Saffron Wraps</div>
    <div class="ticker-item"><span class="dot"></span>Premium Cold Brew</div>
    <div class="ticker-item"><span class="dot"></span>Chef's Secret Sauce</div>
    <div class="ticker-item"><span class="dot"></span>Daily Fresh Bread</div>
  </div>
</div>

<!-- ══════════════════════════════════
     FEATURED ITEMS
═══════════════════════════════════ -->
<section class="section-pad">
  <div class="container">
    <div class="text-center mb-5 reveal">
      <span class="section-label">Most Loved</span>
      <h2>Our <span class="text-gold">Signature</span> Creations</h2>
      <p class="mt-3 mx-auto" style="max-width:500px;">Each item is a carefully curated experience, not just a meal.</p>
    </div>

    <div class="row g-4">
      {% assign featured = site.menu_items | where: "featured", true | limit: 3 %}
      {% if featured.size > 0 %}
        {% for item in featured %}
        <div class="col-md-6 col-lg-4 reveal reveal-delay-{{ forloop.index }}">
          {% include food-card.html
             name=item.title
             category=item.category
             price=item.price
             image=item.image
             description=item.excerpt
             badge=item.badge
             url=item.url
             data_category=item.filter_category %}
        </div>
        {% endfor %}
      {% else %}
        <!-- Fallback static cards -->
        <div class="col-md-6 col-lg-4 reveal reveal-delay-1">
          <div class="food-card">
            <div style="overflow:hidden;"><img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80" alt="Royal Stack" class="food-card-img" loading="lazy"></div>
            <div class="food-card-badge">Chef's Pick</div>
            <div class="food-card-body">
              <div class="food-card-category">Premium Burger</div>
              <div class="food-card-title">The Royal Stack</div>
              <div class="food-card-desc">Wagyu beef patty, aged cheddar, truffle aioli, caramelised onion on brioche.</div>
              <div class="food-card-footer">
                <div class="food-card-price"><span class="currency">₹</span>849</div>
                <a href="{{ '/menu/' | relative_url }}" class="btn-outline-gold py-1 px-3" style="font-size:0.65rem;">Details</a>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-6 col-lg-4 reveal reveal-delay-2">
          <div class="food-card">
            <div style="overflow:hidden;"><img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80" alt="Inferno Pizza" class="food-card-img" loading="lazy"></div>
            <div class="food-card-badge">New</div>
            <div class="food-card-body">
              <div class="food-card-category">Artisan Pizza</div>
              <div class="food-card-title">Inferno Margherita</div>
              <div class="food-card-desc">San Marzano tomatoes, buffalo mozzarella di bufala, fresh basil, EVOO.</div>
              <div class="food-card-footer">
                <div class="food-card-price"><span class="currency">₹</span>1,199</div>
                <a href="{{ '/menu/' | relative_url }}" class="btn-outline-gold py-1 px-3" style="font-size:0.65rem;">Details</a>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-6 col-lg-4 reveal reveal-delay-3">
          <div class="food-card">
            <div style="overflow:hidden;"><img src="https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80" alt="Truffle Fries" class="food-card-img" loading="lazy"></div>
            <div class="food-card-body">
              <div class="food-card-category">Premium Sides</div>
              <div class="food-card-title">Truffle Gold Fries</div>
              <div class="food-card-desc">Hand-cut Agria potatoes, black truffle oil, parmesan snow, micro herbs.</div>
              <div class="food-card-footer">
                <div class="food-card-price"><span class="currency">₹</span>449</div>
                <a href="{{ '/menu/' | relative_url }}" class="btn-outline-gold py-1 px-3" style="font-size:0.65rem;">Details</a>
              </div>
            </div>
          </div>
        </div>
      {% endif %}
    </div>

    <div class="text-center mt-5 reveal">
      <a href="{{ '/menu/' | relative_url }}" class="btn-outline-gold">
        View Full Menu <i class="bi bi-arrow-right ms-2"></i>
      </a>
    </div>
  </div>
</section>

<!-- ══════════════════════════════════
     BRAND PHILOSOPHY
═══════════════════════════════════ -->
<section class="section-pad bg-luxury">
  <div class="container">
    <div class="row align-items-center g-5">
      <div class="col-lg-6 reveal-left">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;">
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&q=80"
               alt="Fine dining" style="border-radius:16px;height:280px;object-fit:cover;width:100%;" loading="lazy">
          <img src="https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&q=80"
               alt="Artisan food" style="border-radius:16px;height:280px;object-fit:cover;width:100%;margin-top:2rem;" loading="lazy">
        </div>
      </div>
      <div class="col-lg-6 reveal-right">
        <span class="section-label">Our Philosophy</span>
        <h2 class="mb-4">Fast Doesn't Mean <span class="text-gold">Ordinary</span></h2>
        <p class="mb-4">At {{ site.title }}, we believe that time is precious — which is why we've spent years perfecting recipes that can be delivered in minutes without compromising on the luxury of taste.</p>
        <p class="mb-4">Every ingredient is ethically sourced. Every dish is hand-crafted by our trained chefs. Every presentation is a work of art.</p>
        <div class="row g-3 mt-2">
          <div class="col-6">
            <div class="glass-card text-center">
              <div style="font-size:1.5rem;color:var(--gold);margin-bottom:0.5rem;"><i class="bi bi-award"></i></div>
              <div style="font-family:var(--font-display);font-size:1rem;color:var(--white);">Award-Winning</div>
              <div style="font-size:0.75rem;color:var(--gray-mid);margin-top:0.25rem;">Best Luxury QSR 2024</div>
            </div>
          </div>
          <div class="col-6">
            <div class="glass-card text-center">
              <div style="font-size:1.5rem;color:var(--gold);margin-bottom:0.5rem;"><i class="bi bi-leaf"></i></div>
              <div style="font-family:var(--font-display);font-size:1rem;color:var(--white);">Sustainable</div>
              <div style="font-size:0.75rem;color:var(--gray-mid);margin-top:0.25rem;">Farm to table sourcing</div>
            </div>
          </div>
        </div>
        <div class="mt-4">
          <a href="{{ '/about/' | relative_url }}" class="btn-luxury"><span>Our Full Story</span></a>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ══════════════════════════════════
     OFFERS PREVIEW
═══════════════════════════════════ -->
<section class="section-pad">
  <div class="container">
    <div class="row g-4">
      <div class="col-lg-7 reveal-left">
        <div class="offer-card" style="min-height:380px;">
          <img src="https://images.unsplash.com/photo-1550547660-d9450f859349?w=900&q=80" alt="Grand Feast" class="offer-card-bg" loading="lazy">
          <div class="offer-card-overlay"></div>
          <div class="offer-card-content">
            <div class="offer-tag">Today Only</div>
            <div class="offer-title" style="font-size:2.2rem;">The Grand Feast Bundle</div>
            <div class="offer-desc">Royal Stack + Inferno Pizza + Truffle Fries + Drink</div>
            <div style="font-family:var(--font-display);font-size:1rem;color:var(--gray-mid);text-decoration:line-through;margin-bottom:0.25rem;">₹2,497</div>
            <div style="font-family:var(--font-display);font-size:2rem;font-weight:700;color:var(--gold);margin-bottom:1rem;">₹1,799</div>
            <a href="{{ '/offers/' | relative_url }}" class="btn-luxury"><span>Claim Deal</span></a>
          </div>
        </div>
      </div>
      <div class="col-lg-5 d-flex flex-column gap-4">
        <div class="offer-card reveal" style="min-height:175px;">
          <img src="https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?w=600&q=80" alt="Happy Hours" class="offer-card-bg" loading="lazy">
          <div class="offer-card-overlay"></div>
          <div class="offer-card-content">
            <div class="offer-tag">Happy Hours</div>
            <div class="offer-title" style="font-size:1.4rem;">3 PM – 6 PM Daily</div>
            <div class="offer-desc">20% off all beverages</div>
          </div>
        </div>
        <div class="offer-card reveal" style="min-height:175px;">
          <img src="https://images.unsplash.com/photo-1618897996318-5a901fa6ca71?w=600&q=80" alt="Weekend" class="offer-card-bg" loading="lazy">
          <div class="offer-card-overlay"></div>
          <div class="offer-card-content">
            <div class="offer-tag">Weekend</div>
            <div class="offer-title" style="font-size:1.4rem;">Chef's Tasting Menu</div>
            <div class="offer-desc">7-course premium experience ₹2,499</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ══════════════════════════════════
     TESTIMONIALS PREVIEW
═══════════════════════════════════ -->
<section class="section-pad bg-charcoal">
  <div class="container">
    <div class="text-center mb-5 reveal">
      <span class="section-label">What They Say</span>
      <h2>Voices of <span class="text-gold">Our Guests</span></h2>
    </div>
    <div class="row g-4">
      {% assign reviews = site.data.testimonials | limit: 3 %}
      {% if reviews %}
        {% for r in reviews %}
        <div class="col-md-4 reveal reveal-delay-{{ forloop.index }}">
          <div class="testimonial-card">
            <div class="testimonial-stars">{% for i in (1..r.rating) %}★{% endfor %}</div>
            <div class="testimonial-text">"{{ r.quote }}"</div>
            <div class="testimonial-author">
              <img src="{{ r.avatar }}" alt="{{ r.name }}" class="testimonial-avatar" loading="lazy">
              <div>
                <div class="testimonial-name">{{ r.name }}</div>
                <div class="testimonial-role">{{ r.role }}</div>
              </div>
            </div>
          </div>
        </div>
        {% endfor %}
      {% else %}
        <!-- Fallback -->
        <div class="col-md-4 reveal reveal-delay-1">
          <div class="testimonial-card">
            <div class="testimonial-stars">★★★★★</div>
            <div class="testimonial-text">"Aurum has completely changed what I expect from fast food. The truffle fries are an obsession."</div>
            <div class="testimonial-author">
              <img src="https://i.pravatar.cc/48?img=11" alt="Ananya" class="testimonial-avatar">
              <div>
                <div class="testimonial-name">Ananya Mehta</div>
                <div class="testimonial-role">Food Critic, The Hindu</div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-4 reveal reveal-delay-2">
          <div class="testimonial-card">
            <div class="testimonial-stars">★★★★★</div>
            <div class="testimonial-text">"The Royal Stack is the best burger I've had in India. Michelin-quality ingredients, street food speed."</div>
            <div class="testimonial-author">
              <img src="https://i.pravatar.cc/48?img=25" alt="Rahul" class="testimonial-avatar">
              <div>
                <div class="testimonial-name">Rahul Kapoor</div>
                <div class="testimonial-role">Restaurateur, Delhi</div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-4 reveal reveal-delay-3">
          <div class="testimonial-card">
            <div class="testimonial-stars">★★★★★</div>
            <div class="testimonial-text">"Walked in expecting fast food, left feeling like I'd dined at a 5-star. Absolutely remarkable."</div>
            <div class="testimonial-author">
              <img src="https://i.pravatar.cc/48?img=48" alt="Priya" class="testimonial-avatar">
              <div>
                <div class="testimonial-name">Priya Nair</div>
                <div class="testimonial-role">Lifestyle Influencer</div>
              </div>
            </div>
          </div>
        </div>
      {% endif %}
    </div>
    <div class="text-center mt-4 reveal">
      <a href="{{ '/testimonials/' | relative_url }}" class="btn-outline-gold">Read All Reviews</a>
    </div>
  </div>
</section>
