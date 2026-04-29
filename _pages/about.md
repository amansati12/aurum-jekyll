---
layout: default
title: "Our Story"
description: "The story behind Aurum Bites — a vision to bring luxury dining to the speed of fast food."
permalink: /about/
---

{% include page-header.html
   label="Our Story"
   title="Born from <span class='text-gold'>Passion</span>"
   subtitle="A dream to make every fast food experience feel like a luxury occasion."
   image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
%}

<!-- Founding Story -->
<section class="section-pad">
  <div class="container">
    <div class="row align-items-center g-5">
      <div class="col-lg-6 reveal-left">
        <span class="section-label">The Beginning</span>
        <h2 class="mb-4">From a Mumbai <span class="text-gold">Street Dream</span></h2>
        <p class="mb-3">It began in {{ site.brand.founded }} when Chef Arjun Malhotra — trained at the Culinary Institute of France — returned to Mumbai with a single vision: to build the world's most luxurious fast food brand.</p>
        <p class="mb-3">Frustrated by the compromise between quality and speed, he spent two years perfecting recipes that could be executed in under 15 minutes, without cutting a single corner on ingredients or presentation.</p>
        <p>The result? {{ site.title }}. A brand where your truffle burger arrives as fast as a standard meal, but tastes like it was made in a 5-star kitchen.</p>
      </div>
      <div class="col-lg-6 reveal-right">
        <div style="position:relative;border-radius:20px;overflow:hidden;height:500px;">
          <img src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80"
               alt="Chef" style="width:100%;height:100%;object-fit:cover;" loading="lazy">
          <div style="position:absolute;bottom:1.5rem;left:1.5rem;">
            <div class="glass-card" style="padding:1rem 1.5rem;">
              <div style="font-family:var(--font-display);font-size:1.1rem;color:var(--white);">Chef Arjun Malhotra</div>
              <div style="font-size:0.75rem;color:var(--gold);">Founder & Executive Chef</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Values -->
<section class="section-pad bg-luxury">
  <div class="container">
    <div class="text-center mb-5 reveal">
      <span class="section-label">Core Values</span>
      <h2>What We <span class="text-gold">Stand For</span></h2>
    </div>
    <div class="row g-4">
      <div class="col-md-6 col-lg-3 reveal reveal-delay-1">
        <div class="glass-card text-center h-100">
          <div style="font-size:2.5rem;color:var(--gold);margin-bottom:1rem;">✦</div>
          <h4 class="text-white mb-2">Luxury</h4>
          <p style="font-size:0.875rem;">Every detail — from plate to packaging — is curated for elegance.</p>
        </div>
      </div>
      <div class="col-md-6 col-lg-3 reveal reveal-delay-2">
        <div class="glass-card text-center h-100">
          <div style="font-size:2.5rem;color:var(--gold);margin-bottom:1rem;"><i class="bi bi-lightning"></i></div>
          <h4 class="text-white mb-2">Speed</h4>
          <p style="font-size:0.875rem;">We respect your time. Every order delivered in under 15 minutes.</p>
        </div>
      </div>
      <div class="col-md-6 col-lg-3 reveal reveal-delay-3">
        <div class="glass-card text-center h-100">
          <div style="font-size:2.5rem;color:var(--gold);margin-bottom:1rem;"><i class="bi bi-leaf"></i></div>
          <h4 class="text-white mb-2">Integrity</h4>
          <p style="font-size:0.875rem;">Ethically sourced, locally grown, never compromised.</p>
        </div>
      </div>
      <div class="col-md-6 col-lg-3 reveal reveal-delay-4">
        <div class="glass-card text-center h-100">
          <div style="font-size:2.5rem;color:var(--gold);margin-bottom:1rem;"><i class="bi bi-heart"></i></div>
          <h4 class="text-white mb-2">Passion</h4>
          <p style="font-size:0.875rem;">Every recipe is a love letter to the art of great food.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Timeline -->
<section class="section-pad">
  <div class="container">
    <div class="text-center mb-5 reveal">
      <span class="section-label">Journey</span>
      <h2>Our <span class="text-gold">Milestones</span></h2>
    </div>
    <div class="row">
      <div class="col-lg-8 mx-auto">
        <div style="position:relative;padding-left:2rem;border-left:1px solid rgba(201,168,76,0.3);">
          {% assign milestones = site.data.milestones %}
          {% if milestones %}
            {% for m in milestones %}
            <div class="mb-5 reveal" style="position:relative;">
              <div style="position:absolute;left:-2.65rem;top:0;width:12px;height:12px;background:var(--gold);border-radius:50%;"></div>
              <div style="font-family:var(--font-accent);font-size:0.65rem;letter-spacing:0.2em;color:var(--gold);margin-bottom:0.5rem;">{{ m.year }}</div>
              <h4 class="text-white mb-2">{{ m.title }}</h4>
              <p style="font-size:0.9rem;">{{ m.description }}</p>
            </div>
            {% endfor %}
          {% else %}
            <div class="mb-5 reveal" style="position:relative;">
              <div style="position:absolute;left:-2.65rem;top:0;width:12px;height:12px;background:var(--gold);border-radius:50%;"></div>
              <div style="font-family:var(--font-accent);font-size:0.65rem;letter-spacing:0.2em;color:var(--gold);margin-bottom:0.5rem;">2019</div>
              <h4 class="text-white mb-2">The First Kitchen Opens</h4>
              <p style="font-size:0.9rem;">A 300 sq ft cloud kitchen in Bandra West. Word spread faster than orders could be fulfilled.</p>
            </div>
            <div class="mb-5 reveal" style="position:relative;">
              <div style="position:absolute;left:-2.65rem;top:0;width:12px;height:12px;background:var(--gold);border-radius:50%;"></div>
              <div style="font-family:var(--font-accent);font-size:0.65rem;letter-spacing:0.2em;color:var(--gold);margin-bottom:0.5rem;">2021</div>
              <h4 class="text-white mb-2">Dine-In Experience Launched</h4>
              <p style="font-size:0.9rem;">Our flagship 80-seater opened to packed tables every night. Featured in Condé Nast Traveller India.</p>
            </div>
            <div class="mb-5 reveal" style="position:relative;">
              <div style="position:absolute;left:-2.65rem;top:0;width:12px;height:12px;background:var(--gold);border-radius:50%;"></div>
              <div style="font-family:var(--font-accent);font-size:0.65rem;letter-spacing:0.2em;color:var(--gold);margin-bottom:0.5rem;">2023</div>
              <h4 class="text-white mb-2">National Expansion</h4>
              <p style="font-size:0.9rem;">Delhi, Bangalore, and Pune outlets opened. 50,000 happy patrons milestone reached.</p>
            </div>
            <div class="reveal" style="position:relative;">
              <div style="position:absolute;left:-2.65rem;top:0;width:12px;height:12px;background:var(--gold);border-radius:50%;box-shadow:var(--shadow-gold);"></div>
              <div style="font-family:var(--font-accent);font-size:0.65rem;letter-spacing:0.2em;color:var(--gold);margin-bottom:0.5rem;">2025</div>
              <h4 class="text-white mb-2">Best Luxury QSR Award</h4>
              <p style="font-size:0.9rem;">Crowned India's top luxury quick-service restaurant brand. International expansion begins.</p>
            </div>
          {% endif %}
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Team -->
<section class="section-pad bg-black-mid">
  <div class="container">
    <div class="text-center mb-5 reveal">
      <span class="section-label">The Team</span>
      <h2>The People Behind <span class="text-gold">the Magic</span></h2>
    </div>
    <div class="row g-4 justify-content-center">
      {% assign team = site.data.team %}
      {% if team %}
        {% for member in team %}
        <div class="col-6 col-md-4 col-lg-3 reveal reveal-delay-{{ forloop.index }}">
          <div class="text-center">
            <div style="width:120px;height:120px;border-radius:50%;overflow:hidden;margin:0 auto 1rem;border:3px solid var(--gold);">
              <img src="{{ member.avatar }}" alt="{{ member.name }}" style="width:100%;height:100%;object-fit:cover;" loading="lazy">
            </div>
            <div style="font-family:var(--font-display);font-size:1rem;color:var(--white);">{{ member.name }}</div>
            <div style="font-size:0.75rem;color:var(--gold);margin-top:0.25rem;">{{ member.role }}</div>
          </div>
        </div>
        {% endfor %}
      {% else %}
        <div class="col-6 col-md-4 col-lg-3 reveal reveal-delay-1">
          <div class="text-center">
            <div style="width:120px;height:120px;border-radius:50%;overflow:hidden;margin:0 auto 1rem;border:3px solid var(--gold);">
              <img src="https://i.pravatar.cc/120?img=33" alt="Arjun" style="width:100%;height:100%;object-fit:cover;">
            </div>
            <div style="font-family:var(--font-display);font-size:1rem;color:var(--white);">Arjun Malhotra</div>
            <div style="font-size:0.75rem;color:var(--gold);margin-top:0.25rem;">Founder & Head Chef</div>
          </div>
        </div>
        <div class="col-6 col-md-4 col-lg-3 reveal reveal-delay-2">
          <div class="text-center">
            <div style="width:120px;height:120px;border-radius:50%;overflow:hidden;margin:0 auto 1rem;border:3px solid var(--gold);">
              <img src="https://i.pravatar.cc/120?img=17" alt="Meera" style="width:100%;height:100%;object-fit:cover;">
            </div>
            <div style="font-family:var(--font-display);font-size:1rem;color:var(--white);">Meera Singh</div>
            <div style="font-size:0.75rem;color:var(--gold);margin-top:0.25rem;">Creative Director</div>
          </div>
        </div>
        <div class="col-6 col-md-4 col-lg-3 reveal reveal-delay-3">
          <div class="text-center">
            <div style="width:120px;height:120px;border-radius:50%;overflow:hidden;margin:0 auto 1rem;border:3px solid var(--gold);">
              <img src="https://i.pravatar.cc/120?img=52" alt="Dev" style="width:100%;height:100%;object-fit:cover;">
            </div>
            <div style="font-family:var(--font-display);font-size:1rem;color:var(--white);">Dev Khanna</div>
            <div style="font-size:0.75rem;color:var(--gold);margin-top:0.25rem;">Pastry Chef</div>
          </div>
        </div>
      {% endif %}
    </div>
  </div>
</section>
