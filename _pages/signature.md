---
layout: default
title: "Signature Collection"
description: "Aurum Bites Signature Collection — our most exclusive, limited-edition gourmet creations."
permalink: /signature/
---

<div class="page-header" style="min-height:70vh;background:linear-gradient(to right, rgba(0,0,0,0.85) 50%, rgba(0,0,0,0.4)),url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80') center/cover;display:flex;align-items:center;padding-top:100px;">
  <div class="container">
    <div class="col-lg-6">
      <span class="section-label">The Pinnacle</span>
      <h1 style="color:var(--white);">The Signature <span class="text-gold">Collection</span></h1>
      <p class="mt-3 mb-4" style="max-width:500px;">Our most exceptional, meticulously developed creations. Each dish represents months of culinary research and the finest available ingredients.</p>
      <div style="display:flex;align-items:center;gap:2rem;padding-top:1.5rem;border-top:1px solid rgba(201,168,76,0.2);">
        <div>
          <div style="font-family:var(--font-display);font-size:1.8rem;color:var(--gold);">7</div>
          <div style="font-size:0.65rem;letter-spacing:0.2em;color:var(--gray-mid);text-transform:uppercase;font-family:var(--font-accent);">Signature Items</div>
        </div>
        <div>
          <div style="font-family:var(--font-display);font-size:1.8rem;color:var(--gold);">Seasonal</div>
          <div style="font-size:0.65rem;letter-spacing:0.2em;color:var(--gray-mid);text-transform:uppercase;font-family:var(--font-accent);">Limited Drops</div>
        </div>
      </div>
    </div>
  </div>
</div>

<section class="section-pad">
  <div class="container">
    <div class="row g-4 mb-4">
      <!-- Hero Signature Item -->
      <div class="col-lg-8 reveal">
        <div style="position:relative;border-radius:var(--radius-md);overflow:hidden;min-height:520px;display:flex;align-items:flex-end;padding:2.5rem;">
          <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1000&q=80" alt="Aurum Crown" style="position:absolute;inset:0;object-fit:cover;width:100%;height:100%;transition:transform var(--t-slow) var(--ease-luxury);" loading="lazy" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
          <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.95) 0%,rgba(0,0,0,0.2) 60%,transparent 100%);"></div>
          <div style="position:absolute;top:1rem;right:1.5rem;font-family:var(--font-display);font-size:5rem;font-weight:900;color:rgba(201,168,76,0.15);line-height:1;">01</div>
          <div style="position:relative;z-index:1;">
            <div style="font-family:var(--font-accent);font-size:0.6rem;letter-spacing:0.3em;color:var(--gold);text-transform:uppercase;margin-bottom:0.5rem;">Our Masterpiece</div>
            <h2 style="color:var(--white);margin-bottom:0.5rem;">The Aurum Crown</h2>
            <p style="color:rgba(255,255,255,0.7);font-size:0.9rem;max-width:500px;margin-bottom:1.5rem;">A5 Wagyu, black truffle shavings, foie gras torchon, 24k gold leaf, champagne onion foam, aged Gruyère. The world's most luxurious fast food burger.</p>
            <div style="display:flex;align-items:center;gap:1.5rem;">
              <div style="font-family:var(--font-display);font-size:2rem;font-weight:700;color:var(--gold);">₹1,499</div>
              <a href="https://wa.me/{{ site.brand.whatsapp }}?text=Hi!%20I'd%20like%20to%20order%20The%20Aurum%20Crown" class="btn-luxury" target="_blank"><span>Order via WhatsApp</span></a>
            </div>
          </div>
        </div>
      </div>

      <div class="col-lg-4 d-flex flex-column gap-4">
        <div class="reveal" style="position:relative;border-radius:var(--radius-md);overflow:hidden;flex:1;min-height:240px;display:flex;align-items:flex-end;padding:2rem;">
          <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80" alt="Black Diamond Pizza" style="position:absolute;inset:0;object-fit:cover;width:100%;height:100%;" loading="lazy">
          <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.9) 0%,transparent 60%);"></div>
          <div style="position:absolute;top:1rem;right:1.5rem;font-family:var(--font-display);font-size:3rem;font-weight:900;color:rgba(201,168,76,0.15);line-height:1;">02</div>
          <div style="position:relative;z-index:1;">
            <div style="font-size:0.6rem;letter-spacing:0.3em;color:var(--gold);font-family:var(--font-accent);text-transform:uppercase;">Limited</div>
            <h3 style="color:var(--white);margin:0.25rem 0;">Black Diamond Pizza</h3>
            <div style="font-family:var(--font-display);font-size:1.4rem;color:var(--gold);">₹1,799</div>
          </div>
        </div>
      </div>
    </div>

    <div class="row g-4">
      {% assign sig_items = site.data.signature %}
      {% if sig_items %}
        {% for item in sig_items %}
        <div class="col-md-6 col-lg-4 reveal reveal-delay-{{ forloop.index }}">
          <div style="position:relative;border-radius:var(--radius-md);overflow:hidden;min-height:380px;display:flex;align-items:flex-end;padding:2rem;transition:transform var(--t-med) var(--ease-luxury);" onmouseover="this.style.transform='translateY(-8px)'" onmouseout="this.style.transform='translateY(0)'">
            <img src="{{ item.image }}" alt="{{ item.name }}" style="position:absolute;inset:0;object-fit:cover;width:100%;height:100%;" loading="lazy">
            <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.9) 0%,transparent 60%);"></div>
            <div style="position:relative;z-index:1;">
              <div style="font-size:0.6rem;letter-spacing:0.3em;color:var(--gold);font-family:var(--font-accent);text-transform:uppercase;margin-bottom:0.3rem;">{{ item.label }}</div>
              <h3 style="color:var(--white);margin-bottom:0.5rem;">{{ item.name }}</h3>
              <div style="font-family:var(--font-display);font-size:1.4rem;color:var(--gold);margin-bottom:1rem;">₹{{ item.price }}</div>
              <a href="https://wa.me/{{ site.brand.whatsapp }}?text=Hi!%20I'd%20like%20to%20order%20{{ item.name | url_encode }}" class="btn-luxury btn-sm" target="_blank" style="font-size:0.65rem;padding:0.6rem 1.25rem;"><span>Order</span></a>
            </div>
          </div>
        </div>
        {% endfor %}
      {% else %}
        <div class="col-md-6 col-lg-4 reveal reveal-delay-1">
          <div style="position:relative;border-radius:var(--radius-md);overflow:hidden;min-height:380px;display:flex;align-items:flex-end;padding:2rem;">
            <img src="https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=80" alt="Caviar Toast" style="position:absolute;inset:0;object-fit:cover;width:100%;height:100%;" loading="lazy">
            <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.9) 0%,transparent 60%);"></div>
            <div style="position:relative;z-index:1;">
              <div style="font-size:0.6rem;letter-spacing:0.3em;color:var(--gold);font-family:var(--font-accent);text-transform:uppercase;">Breakfast Luxury</div>
              <h3 style="color:var(--white);margin:0.3rem 0;">Caviar Egg Toast</h3>
              <div style="font-family:var(--font-display);font-size:1.4rem;color:var(--gold);margin-bottom:1rem;">₹999</div>
              <a href="{{ '/contact/' | relative_url }}" class="btn-luxury" style="font-size:0.65rem;padding:0.6rem 1.25rem;"><span>Reserve</span></a>
            </div>
          </div>
        </div>
        <div class="col-md-6 col-lg-4 reveal reveal-delay-2">
          <div style="position:relative;border-radius:var(--radius-md);overflow:hidden;min-height:380px;display:flex;align-items:flex-end;padding:2rem;">
            <img src="https://images.unsplash.com/photo-1600335895229-6e75511892c8?w=600&q=80" alt="Lobster Roll" style="position:absolute;inset:0;object-fit:cover;width:100%;height:100%;" loading="lazy">
            <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.9) 0%,transparent 60%);"></div>
            <div style="position:relative;z-index:1;">
              <div style="font-size:0.6rem;letter-spacing:0.3em;color:var(--gold);font-family:var(--font-accent);text-transform:uppercase;">Seafood</div>
              <h3 style="color:var(--white);margin:0.3rem 0;">Saffron Lobster Roll</h3>
              <div style="font-family:var(--font-display);font-size:1.4rem;color:var(--gold);margin-bottom:1rem;">₹2,299</div>
              <a href="{{ '/contact/' | relative_url }}" class="btn-luxury" style="font-size:0.65rem;padding:0.6rem 1.25rem;"><span>Reserve</span></a>
            </div>
          </div>
        </div>
        <div class="col-md-6 col-lg-4 reveal reveal-delay-3">
          <div style="position:relative;border-radius:var(--radius-md);overflow:hidden;min-height:380px;display:flex;align-items:flex-end;padding:2rem;">
            <img src="https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80" alt="Crème Brûlée" style="position:absolute;inset:0;object-fit:cover;width:100%;height:100%;" loading="lazy">
            <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.9) 0%,transparent 60%);"></div>
            <div style="position:relative;z-index:1;">
              <div style="font-size:0.6rem;letter-spacing:0.3em;color:var(--gold);font-family:var(--font-accent);text-transform:uppercase;">Dessert</div>
              <h3 style="color:var(--white);margin:0.3rem 0;">Gold Leaf Crème Brûlée</h3>
              <div style="font-family:var(--font-display);font-size:1.4rem;color:var(--gold);margin-bottom:1rem;">₹649</div>
              <a href="{{ '/contact/' | relative_url }}" class="btn-luxury" style="font-size:0.65rem;padding:0.6rem 1.25rem;"><span>Reserve</span></a>
            </div>
          </div>
        </div>
      {% endif %}
    </div>
  </div>
</section>
