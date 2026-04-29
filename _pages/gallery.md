---
layout: default
title: "Gallery"
description: "Aurum Bites Gallery — a visual feast of our gourmet creations, interiors, and culinary artistry."
permalink: /gallery/
---

{% include page-header.html
   label="Visual Diary"
   title="A Feast for <span class='text-gold'>the Eyes</span>"
   subtitle="Every frame a story. Every dish a masterpiece."
   image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
%}

<section class="section-pad">
  <div class="container">
    <div class="menu-filter-bar reveal">
      <button class="filter-btn active" data-gfilter="all">All</button>
      <button class="filter-btn" data-gfilter="food">Food</button>
      <button class="filter-btn" data-gfilter="interior">Interior</button>
      <button class="filter-btn" data-gfilter="kitchen">Kitchen</button>
      <button class="filter-btn" data-gfilter="events">Events</button>
    </div>

    <div class="masonry-grid">

      {% assign gallery_items = site.data.gallery %}
      {% if gallery_items %}
        {% for item in gallery_items %}
        <div class="masonry-item reveal" data-gtag="{{ item.tag }}">
          <img src="{{ item.image }}" alt="{{ item.caption }}" loading="lazy">
          <div class="masonry-overlay">
            <div class="masonry-overlay-text">{{ item.caption }}</div>
          </div>
        </div>
        {% endfor %}
      {% else %}
        <!-- Fallback static gallery -->
        <div class="masonry-item reveal" data-gtag="food">
          <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80" alt="Royal Stack" loading="lazy">
          <div class="masonry-overlay"><div class="masonry-overlay-text">The Royal Stack</div></div>
        </div>
        <div class="masonry-item reveal" data-gtag="interior">
          <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80" alt="Interior" loading="lazy">
          <div class="masonry-overlay"><div class="masonry-overlay-text">Our Flagship Dining Room</div></div>
        </div>
        <div class="masonry-item reveal" data-gtag="food">
          <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80" alt="Pizza" loading="lazy">
          <div class="masonry-overlay"><div class="masonry-overlay-text">Inferno Margherita</div></div>
        </div>
        <div class="masonry-item reveal" data-gtag="kitchen">
          <img src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80" alt="Chef" loading="lazy">
          <div class="masonry-overlay"><div class="masonry-overlay-text">Craftsmanship in Motion</div></div>
        </div>
        <div class="masonry-item reveal" data-gtag="food">
          <img src="https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&q=80" alt="Fries" loading="lazy">
          <div class="masonry-overlay"><div class="masonry-overlay-text">Truffle Gold Fries</div></div>
        </div>
        <div class="masonry-item reveal" data-gtag="interior">
          <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80" alt="Bar" loading="lazy">
          <div class="masonry-overlay"><div class="masonry-overlay-text">The Aurum Bar</div></div>
        </div>
        <div class="masonry-item reveal" data-gtag="food">
          <img src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&q=80" alt="Shake" loading="lazy">
          <div class="masonry-overlay"><div class="masonry-overlay-text">Gold Leaf Milkshake</div></div>
        </div>
        <div class="masonry-item reveal" data-gtag="events">
          <img src="https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&q=80" alt="Event" loading="lazy">
          <div class="masonry-overlay"><div class="masonry-overlay-text">Exclusive Tasting Night</div></div>
        </div>
        <div class="masonry-item reveal" data-gtag="food">
          <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80" alt="Truffle Pizza" loading="lazy">
          <div class="masonry-overlay"><div class="masonry-overlay-text">Truffle Funghi Pizza</div></div>
        </div>
        <div class="masonry-item reveal" data-gtag="kitchen">
          <img src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80" alt="Kitchen" loading="lazy">
          <div class="masonry-overlay"><div class="masonry-overlay-text">Our Open Kitchen</div></div>
        </div>
        <div class="masonry-item reveal" data-gtag="food">
          <img src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80" alt="Fondant" loading="lazy">
          <div class="masonry-overlay"><div class="masonry-overlay-text">Dark Chocolate Fondant</div></div>
        </div>
        <div class="masonry-item reveal" data-gtag="events">
          <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80" alt="Gala" loading="lazy">
          <div class="masonry-overlay"><div class="masonry-overlay-text">Aurum Annual Gala</div></div>
        </div>
      {% endif %}

    </div>
  </div>
</section>
