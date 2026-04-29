---
layout: default
title: "Food Stories"
description: "Aurum Bites Food Stories — behind-the-scenes culinary tales, ingredient journeys, and chef insights."
permalink: /stories/
---

{% include page-header.html
   label="Editorial"
   title="Food <span class='text-gold'>Stories</span>"
   subtitle="Behind every extraordinary dish is an extraordinary story."
   image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
%}

<section class="section-pad">
  <div class="container">

    {% assign all_posts = site.posts %}
    {% if all_posts.size > 0 %}

      <!-- Featured Post -->
      {% assign featured_post = site.posts | where: "featured", true | first %}
      {% assign first_post = featured_post | default: site.posts.first %}

      <div class="row g-5 align-items-center mb-5 reveal">
        <div class="col-lg-7">
          <div style="border-radius:var(--radius-md);overflow:hidden;height:460px;">
            <img src="{{ first_post.image | default: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1000&q=80' }}"
                 alt="{{ first_post.title }}"
                 style="width:100%;height:100%;object-fit:cover;transition:transform var(--t-slow) var(--ease-luxury);"
                 onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'"
                 loading="lazy">
          </div>
        </div>
        <div class="col-lg-5">
          <div class="blog-date">{{ first_post.date | date: "%B %d, %Y" }} &nbsp;·&nbsp; {{ first_post.category | default: "Cover Story" }}</div>
          <h2 style="color:var(--white);margin-bottom:1rem;">{{ first_post.title }}</h2>
          <p class="mb-4">{{ first_post.excerpt | strip_html | truncatewords: 40 }}</p>
          <a href="{{ first_post.url | relative_url }}" class="btn-luxury"><span>Read Full Story</span></a>
        </div>
      </div>

      <div class="divider-gold reveal"><span><i class="bi bi-diamond"></i></span></div>

      <!-- Posts Grid -->
      <div class="row g-4 mt-2">
        {% assign remaining = site.posts | where_exp: "post", "post.url != first_post.url" %}
        {% for post in remaining %}
        <div class="col-md-6 col-lg-4 reveal reveal-delay-{{ forloop.index | modulo: 3 | plus: 1 }}">
          <div class="blog-card">
            <div style="overflow:hidden;">
              <img src="{{ post.image | default: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=700&q=80' }}"
                   alt="{{ post.title }}" class="blog-card-img" loading="lazy">
            </div>
            <div class="blog-card-body">
              <div class="blog-date">{{ post.date | date: "%B %d, %Y" }} &nbsp;·&nbsp; {{ post.category | default: "Stories" }}</div>
              <div class="blog-title">{{ post.title }}</div>
              <p style="font-size:0.85rem;margin-bottom:1.25rem;">{{ post.excerpt | strip_html | truncatewords: 20 }}</p>
              <a href="{{ post.url | relative_url }}"
                 style="font-family:var(--font-accent);font-size:0.65rem;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:var(--gold);">
                Read More <i class="bi bi-arrow-right ms-1"></i>
              </a>
            </div>
          </div>
        </div>
        {% endfor %}
      </div>

    {% else %}

      <!-- Fallback static posts when no _posts exist yet -->
      <div class="row g-5 align-items-center mb-5 reveal">
        <div class="col-lg-7">
          <div style="border-radius:var(--radius-md);overflow:hidden;height:460px;">
            <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1000&q=80"
                 alt="Featured Post"
                 style="width:100%;height:100%;object-fit:cover;transition:transform var(--t-slow) var(--ease-luxury);"
                 onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'" loading="lazy">
          </div>
        </div>
        <div class="col-lg-5">
          <div class="blog-date">April 14, 2025 &nbsp;·&nbsp; Cover Story</div>
          <h2 style="color:var(--white);margin-bottom:1rem;">The Hunt for the Perfect <span class="text-gold">Wagyu Patty</span></h2>
          <p class="mb-3">Chef Arjun spent eight months in Japan, visiting farms in Miyazaki Prefecture and learning the ancient art of raising A5 Wagyu cattle.</p>
          <p class="mb-4" style="font-size:0.875rem;">The marbling score of A5 Wagyu is unlike anything else in the culinary world. When it meets high heat, it creates a buttery richness that no other beef can replicate…</p>
          <a href="{{ '/stories/wagyu-journey/' | relative_url }}" class="btn-luxury"><span>Read Full Story</span></a>
        </div>
      </div>

      <div class="divider-gold reveal"><span><i class="bi bi-diamond"></i></span></div>

      <div class="row g-4 mt-2">

        <div class="col-md-6 col-lg-4 reveal reveal-delay-1">
          <div class="blog-card">
            <div style="overflow:hidden;">
              <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=700&q=80" alt="Truffle" class="blog-card-img" loading="lazy">
            </div>
            <div class="blog-card-body">
              <div class="blog-date">March 28, 2025 &nbsp;·&nbsp; Ingredients</div>
              <div class="blog-title">The Black Diamond: Our Obsession with Truffle</div>
              <p style="font-size:0.85rem;margin-bottom:1.25rem;">How we source Périgord black truffles from France every season and why no substitution will ever do.</p>
              <a href="{{ '/stories/truffle-obsession/' | relative_url }}"
                 style="font-family:var(--font-accent);font-size:0.65rem;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:var(--gold);">
                Read More <i class="bi bi-arrow-right ms-1"></i>
              </a>
            </div>
          </div>
        </div>

        <div class="col-md-6 col-lg-4 reveal reveal-delay-2">
          <div class="blog-card">
            <div style="overflow:hidden;">
              <img src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=700&q=80" alt="Kitchen" class="blog-card-img" loading="lazy">
            </div>
            <div class="blog-card-body">
              <div class="blog-date">March 10, 2025 &nbsp;·&nbsp; Behind the Scenes</div>
              <div class="blog-title">A Day in the Aurum Kitchen: 6 AM to Midnight</div>
              <p style="font-size:0.85rem;margin-bottom:1.25rem;">We follow our brigade for one full service — from prep to the last table. The discipline, the artistry, the chaos.</p>
              <a href="{{ '/stories/kitchen-day/' | relative_url }}"
                 style="font-family:var(--font-accent);font-size:0.65rem;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:var(--gold);">
                Read More <i class="bi bi-arrow-right ms-1"></i>
              </a>
            </div>
          </div>
        </div>

        <div class="col-md-6 col-lg-4 reveal reveal-delay-3">
          <div class="blog-card">
            <div style="overflow:hidden;">
              <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700&q=80" alt="Pizza" class="blog-card-img" loading="lazy">
            </div>
            <div class="blog-card-body">
              <div class="blog-date">February 22, 2025 &nbsp;·&nbsp; Craft</div>
              <div class="blog-title">Why Our Pizza Dough Ferments for 72 Hours</div>
              <p style="font-size:0.85rem;margin-bottom:1.25rem;">Most fast food pizzas take 30 minutes. Ours starts three days before you order. Here is why that matters enormously.</p>
              <a href="{{ '/stories/pizza-dough/' | relative_url }}"
                 style="font-family:var(--font-accent);font-size:0.65rem;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:var(--gold);">
                Read More <i class="bi bi-arrow-right ms-1"></i>
              </a>
            </div>
          </div>
        </div>

        <div class="col-md-6 col-lg-4 reveal reveal-delay-1">
          <div class="blog-card">
            <div style="overflow:hidden;">
              <img src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=700&q=80" alt="Chocolate" class="blog-card-img" loading="lazy">
            </div>
            <div class="blog-card-body">
              <div class="blog-date">February 5, 2025 &nbsp;·&nbsp; Dessert</div>
              <div class="blog-title">Valrhona: The Chocolate That Changed Everything</div>
              <p style="font-size:0.85rem;margin-bottom:1.25rem;">Our pastry chef Dev explains why he flew to Lyon to meet the Valrhona team and what he discovered.</p>
              <a href="{{ '/stories/valrhona-chocolate/' | relative_url }}"
                 style="font-family:var(--font-accent);font-size:0.65rem;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:var(--gold);">
                Read More <i class="bi bi-arrow-right ms-1"></i>
              </a>
            </div>
          </div>
        </div>

        <div class="col-md-6 col-lg-4 reveal reveal-delay-2">
          <div class="blog-card">
            <div style="overflow:hidden;">
              <img src="https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=700&q=80" alt="Burrata" class="blog-card-img" loading="lazy">
            </div>
            <div class="blog-card-body">
              <div class="blog-date">January 18, 2025 &nbsp;·&nbsp; Sourcing</div>
              <div class="blog-title">From Puglia with Love: Our Burrata Story</div>
              <p style="font-size:0.85rem;margin-bottom:1.25rem;">Every Monday, a cooled shipment of fresh burrata arrives from a 4th-generation family caseificio in Andria.</p>
              <a href="{{ '/stories/burrata-story/' | relative_url }}"
                 style="font-family:var(--font-accent);font-size:0.65rem;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:var(--gold);">
                Read More <i class="bi bi-arrow-right ms-1"></i>
              </a>
            </div>
          </div>
        </div>

        <div class="col-md-6 col-lg-4 reveal reveal-delay-3">
          <div class="blog-card">
            <div style="overflow:hidden;">
              <img src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=700&q=80" alt="Shake" class="blog-card-img" loading="lazy">
            </div>
            <div class="blog-card-body">
              <div class="blog-date">January 3, 2025 &nbsp;·&nbsp; Innovation</div>
              <div class="blog-title">24 Karat: The Story Behind Our Gold Milkshake</div>
              <p style="font-size:0.85rem;margin-bottom:1.25rem;">Edible gold leaf on a milkshake — gimmick or genius? We explain the science, the sourcing, and why it changes the taste.</p>
              <a href="{{ '/stories/gold-milkshake/' | relative_url }}"
                 style="font-family:var(--font-accent);font-size:0.65rem;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:var(--gold);">
                Read More <i class="bi bi-arrow-right ms-1"></i>
              </a>
            </div>
          </div>
        </div>

      </div><!-- /row -->

    {% endif %}

    <!-- Pagination (Jekyll built-in) -->
    {% if paginator %}
    <div class="d-flex justify-content-center align-items-center gap-2 mt-5 reveal">
      {% if paginator.previous_page %}
      <a href="{{ paginator.previous_page_path | relative_url }}"
         style="width:40px;height:40px;border-radius:50%;background:var(--charcoal);border:1px solid rgba(201,168,76,0.2);color:var(--gray-mid);display:flex;align-items:center;justify-content:center;text-decoration:none;">
        <i class="bi bi-chevron-left"></i>
      </a>
      {% endif %}
      {% for page in (1..paginator.total_pages) %}
      <a href="{% if page == 1 %}{{ '/stories/' | relative_url }}{% else %}{{ '/stories/page/' | relative_url }}{{ page }}/{% endif %}"
         style="width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:var(--font-accent);font-size:0.8rem;text-decoration:none;{% if page == paginator.page %}background:var(--gold);color:var(--black);border:none;{% else %}background:var(--charcoal);border:1px solid rgba(201,168,76,0.2);color:var(--gray-mid);{% endif %}">
        {{ page }}
      </a>
      {% endfor %}
      {% if paginator.next_page %}
      <a href="{{ paginator.next_page_path | relative_url }}"
         style="width:40px;height:40px;border-radius:50%;background:var(--charcoal);border:1px solid rgba(201,168,76,0.2);color:var(--gray-mid);display:flex;align-items:center;justify-content:center;text-decoration:none;">
        <i class="bi bi-chevron-right"></i>
      </a>
      {% endif %}
    </div>
    {% endif %}

  </div>
</section>
