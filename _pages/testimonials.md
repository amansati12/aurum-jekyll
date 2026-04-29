---
layout: default
title: "Reviews"
description: "What our guests say about Aurum Bites — genuine reviews from patrons who've experienced the luxury."
permalink: /testimonials/
---

{% include page-header.html
   label="Guest Reviews"
   title="What Our <span class='text-gold'>Guests</span> Say"
   subtitle="Genuine voices from patrons who've experienced the Aurum difference."
   image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
%}

<!-- Rating Summary -->
<section class="section-pad">
  <div class="container">
    <div class="row g-4 align-items-center mb-5 reveal">
      <div class="col-lg-4 text-center">
        <div style="font-family:var(--font-display);font-size:6rem;font-weight:900;color:var(--gold);line-height:1;">4.9</div>
        <div style="color:var(--gold);font-size:1.5rem;letter-spacing:4px;margin:0.5rem 0;">★★★★★</div>
        <div style="font-family:var(--font-accent);font-size:0.7rem;letter-spacing:0.2em;color:var(--gray-mid);text-transform:uppercase;">Based on 2,847 reviews</div>
      </div>
      <div class="col-lg-8">
        {% assign ratings = "5,4,3,2,1" | split: "," %}
        {% assign percents = "84,11,3,1,1" | split: "," %}
        {% for star in ratings %}
        {% assign i = forloop.index0 %}
        <div style="display:flex;align-items:center;gap:1rem;margin-bottom:0.75rem;">
          <div style="font-family:var(--font-accent);font-size:0.75rem;color:var(--gray-mid);min-width:40px;">{{ star }}★</div>
          <div style="flex:1;background:var(--charcoal);border-radius:999px;height:6px;overflow:hidden;">
            <div class="rating-bar-fill" style="height:100%;background:linear-gradient(90deg,var(--gold-dark),var(--gold));border-radius:999px;width:{{ percents[i] }}%;transition:width 1s ease;"></div>
          </div>
          <div style="font-family:var(--font-accent);font-size:0.7rem;color:var(--gray-mid);min-width:30px;">{{ percents[i] }}%</div>
        </div>
        {% endfor %}
      </div>
    </div>

    <!-- Reviews Grid -->
    <div class="row g-4">
      {% assign all_reviews = site.data.testimonials %}
      {% if all_reviews %}
        {% for r in all_reviews %}
        <div class="col-md-6 col-lg-4 reveal reveal-delay-{{ forloop.index | modulo: 3 | plus: 1 }}">
          <div class="testimonial-card">
            <div class="testimonial-stars">{% for i in (1..r.rating) %}★{% endfor %}</div>
            <div class="testimonial-text">"{{ r.quote }}"</div>
            <div style="font-family:var(--font-accent);font-size:0.65rem;color:var(--gray-dark);margin-bottom:1rem;">{{ r.date }} &nbsp;·&nbsp; {{ r.platform | default: 'Google' }}</div>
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
        <!-- Fallback reviews -->
        <div class="col-md-6 col-lg-4 reveal reveal-delay-1">
          <div class="testimonial-card">
            <div class="testimonial-stars">★★★★★</div>
            <div class="testimonial-text">"Aurum has completely changed what I expect from fast food. The truffle fries are an obsession."</div>
            <div class="testimonial-author">
              <img src="https://i.pravatar.cc/48?img=11" alt="Ananya" class="testimonial-avatar">
              <div><div class="testimonial-name">Ananya Mehta</div><div class="testimonial-role">Food Critic, The Hindu</div></div>
            </div>
          </div>
        </div>
        <div class="col-md-6 col-lg-4 reveal reveal-delay-2">
          <div class="testimonial-card">
            <div class="testimonial-stars">★★★★★</div>
            <div class="testimonial-text">"The Royal Stack is the best burger I've had in India. Michelin-quality ingredients, street food speed."</div>
            <div class="testimonial-author">
              <img src="https://i.pravatar.cc/48?img=25" alt="Rahul" class="testimonial-avatar">
              <div><div class="testimonial-name">Rahul Kapoor</div><div class="testimonial-role">Restaurateur, Delhi</div></div>
            </div>
          </div>
        </div>
        <div class="col-md-6 col-lg-4 reveal reveal-delay-3">
          <div class="testimonial-card">
            <div class="testimonial-stars">★★★★★</div>
            <div class="testimonial-text">"Walked in expecting fast food, left feeling like I'd dined at a 5-star. Absolutely remarkable."</div>
            <div class="testimonial-author">
              <img src="https://i.pravatar.cc/48?img=48" alt="Priya" class="testimonial-avatar">
              <div><div class="testimonial-name">Priya Nair</div><div class="testimonial-role">Lifestyle Influencer</div></div>
            </div>
          </div>
        </div>
        <div class="col-md-6 col-lg-4 reveal reveal-delay-1">
          <div class="testimonial-card">
            <div class="testimonial-stars">★★★★★</div>
            <div class="testimonial-text">"The interior alone is worth the visit. Feels like dining in a Milanese concept restaurant, not a fast-food chain."</div>
            <div class="testimonial-author">
              <img src="https://i.pravatar.cc/48?img=36" alt="Vikram" class="testimonial-avatar">
              <div><div class="testimonial-name">Vikram Sethi</div><div class="testimonial-role">Architect, Mumbai</div></div>
            </div>
          </div>
        </div>
        <div class="col-md-6 col-lg-4 reveal reveal-delay-2">
          <div class="testimonial-card">
            <div class="testimonial-stars">★★★★★</div>
            <div class="testimonial-text">"Ordered the Gold Leaf Shake on a whim. I was not prepared. It's been weeks and I still think about it."</div>
            <div class="testimonial-author">
              <img src="https://i.pravatar.cc/48?img=20" alt="Smita" class="testimonial-avatar">
              <div><div class="testimonial-name">Smita Rao</div><div class="testimonial-role">Food Blogger</div></div>
            </div>
          </div>
        </div>
        <div class="col-md-6 col-lg-4 reveal reveal-delay-3">
          <div class="testimonial-card">
            <div class="testimonial-stars">★★★★★</div>
            <div class="testimonial-text">"We hosted our team lunch here. 15 people, every single one left with a smile. Service is impeccable."</div>
            <div class="testimonial-author">
              <img src="https://i.pravatar.cc/48?img=60" alt="Nikhil" class="testimonial-avatar">
              <div><div class="testimonial-name">Nikhil Joshi</div><div class="testimonial-role">CEO, TechWave India</div></div>
            </div>
          </div>
        </div>
      {% endif %}
    </div>

    <!-- Leave a Review CTA -->
    <div class="text-center mt-5 reveal">
      <div class="glass-card" style="max-width:600px;margin:0 auto;text-align:center;">
        <div style="font-size:2rem;color:var(--gold);margin-bottom:1rem;"><i class="bi bi-star"></i></div>
        <h3 class="text-white mb-3">Share Your Experience</h3>
        <p class="mb-4">Dined with us recently? We'd love to hear about your experience.</p>
        <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;">
          <a href="https://g.page/aurumbites/review" target="_blank" class="btn-luxury"><span><i class="bi bi-google me-2"></i>Review on Google</span></a>
          <a href="{{ '/contact/' | relative_url }}" class="btn-outline-gold">Send Us Feedback</a>
        </div>
      </div>
    </div>

  </div>
</section>
