---
layout: default
title: "Menu"
description: "Explore the Aurum Bites full menu — premium burgers, artisan pizzas, gourmet sides, and luxury beverages."
permalink: /menu/
---

{% include page-header.html
   label="The Menu"
   title="Curated <span class='text-gold'>Excellence</span>"
   subtitle="Every item crafted with purpose and plated with artistry."
   image="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1920&q=80"
%}

<section class="section-pad">
  <div class="container">

    <!-- Filter Bar -->
    <div class="menu-filter-bar reveal">
      <button class="filter-btn active" data-filter="all">All</button>
      <button class="filter-btn" data-filter="burger">Burgers</button>
      <button class="filter-btn" data-filter="pizza">Pizzas</button>
      <button class="filter-btn" data-filter="sides">Sides</button>
      <button class="filter-btn" data-filter="beverages">Beverages</button>
      <button class="filter-btn" data-filter="desserts">Desserts</button>
      <button class="filter-btn" data-filter="wraps">Wraps</button>
    </div>

    <div class="row g-4">

      <!-- ── Burgers ── -->
      <div class="col-md-6 col-lg-4" data-category="burger">
        <div class="food-card">
          <div style="overflow:hidden;"><img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80" alt="Royal Stack" class="food-card-img" loading="lazy"></div>
          <div class="food-card-badge">Bestseller</div>
          <div class="food-card-body">
            <div class="food-card-category">Premium Burger</div>
            <div class="food-card-title">The Royal Stack</div>
            <div class="food-card-desc">Wagyu beef patty, aged cheddar, truffle aioli, caramelised onion, brioche bun.</div>
            <div class="food-card-footer">
              <div class="food-card-price"><span class="currency">₹</span>849</div>
              <a href="{{ '/menu/royal-stack/' | relative_url }}" class="btn-outline-gold py-1 px-3" style="font-size:0.65rem;">Details</a>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-6 col-lg-4" data-category="burger">
        <div class="food-card">
          <div style="overflow:hidden;"><img src="https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&q=80" alt="Noir Burger" class="food-card-img" loading="lazy"></div>
          <div class="food-card-body">
            <div class="food-card-category">Signature Burger</div>
            <div class="food-card-title">Noir Black Burger</div>
            <div class="food-card-desc">Black charcoal bun, smoked angus, aged cheddar, jalapeño relish, gold mustard.</div>
            <div class="food-card-footer">
              <div class="food-card-price"><span class="currency">₹</span>749</div>
              <a href="{{ '/menu/' | relative_url }}" class="btn-outline-gold py-1 px-3" style="font-size:0.65rem;">Details</a>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-6 col-lg-4" data-category="burger">
        <div class="food-card">
          <div style="overflow:hidden;"><img src="https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=600&q=80" alt="Maharaja" class="food-card-img" loading="lazy"></div>
          <div class="food-card-badge">Veg</div>
          <div class="food-card-body">
            <div class="food-card-category">Heritage Burger</div>
            <div class="food-card-title">The Maharaja</div>
            <div class="food-card-desc">Spiced paneer tikka patty, mango chutney, crispy onion rings, saffron mayo.</div>
            <div class="food-card-footer">
              <div class="food-card-price"><span class="currency">₹</span>699</div>
              <a href="{{ '/menu/' | relative_url }}" class="btn-outline-gold py-1 px-3" style="font-size:0.65rem;">Details</a>
            </div>
          </div>
        </div>
      </div>

      <!-- ── Pizzas ── -->
      <div class="col-md-6 col-lg-4" data-category="pizza">
        <div class="food-card">
          <div style="overflow:hidden;"><img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80" alt="Margherita" class="food-card-img" loading="lazy"></div>
          <div class="food-card-body">
            <div class="food-card-category">Woodfire Pizza</div>
            <div class="food-card-title">Inferno Margherita</div>
            <div class="food-card-desc">San Marzano tomatoes, buffalo mozzarella di bufala, fresh basil, EVOO.</div>
            <div class="food-card-footer">
              <div class="food-card-price"><span class="currency">₹</span>1,199</div>
              <a href="{{ '/menu/' | relative_url }}" class="btn-outline-gold py-1 px-3" style="font-size:0.65rem;">Details</a>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-6 col-lg-4" data-category="pizza">
        <div class="food-card">
          <div style="overflow:hidden;"><img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80" alt="Truffle Pizza" class="food-card-img" loading="lazy"></div>
          <div class="food-card-badge">Premium</div>
          <div class="food-card-body">
            <div class="food-card-category">Signature Pizza</div>
            <div class="food-card-title">Truffle Funghi</div>
            <div class="food-card-desc">Truffle cream base, mixed forest mushrooms, taleggio, parmesan shavings.</div>
            <div class="food-card-footer">
              <div class="food-card-price"><span class="currency">₹</span>1,399</div>
              <a href="{{ '/menu/' | relative_url }}" class="btn-outline-gold py-1 px-3" style="font-size:0.65rem;">Details</a>
            </div>
          </div>
        </div>
      </div>

      <!-- ── Sides ── -->
      <div class="col-md-6 col-lg-4" data-category="sides">
        <div class="food-card">
          <div style="overflow:hidden;"><img src="https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80" alt="Truffle Fries" class="food-card-img" loading="lazy"></div>
          <div class="food-card-body">
            <div class="food-card-category">Premium Side</div>
            <div class="food-card-title">Truffle Gold Fries</div>
            <div class="food-card-desc">Hand-cut Agria potatoes, black truffle oil, parmesan snow, micro herbs.</div>
            <div class="food-card-footer">
              <div class="food-card-price"><span class="currency">₹</span>449</div>
              <a href="{{ '/menu/' | relative_url }}" class="btn-outline-gold py-1 px-3" style="font-size:0.65rem;">Details</a>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-6 col-lg-4" data-category="sides">
        <div class="food-card">
          <div style="overflow:hidden;"><img src="https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=600&q=80" alt="Burrata" class="food-card-img" loading="lazy"></div>
          <div class="food-card-body">
            <div class="food-card-category">Premium Salad</div>
            <div class="food-card-title">Heritage Burrata</div>
            <div class="food-card-desc">Burrata, heirloom tomatoes, basil oil, aged balsamic reduction, sea salt.</div>
            <div class="food-card-footer">
              <div class="food-card-price"><span class="currency">₹</span>599</div>
              <a href="{{ '/menu/' | relative_url }}" class="btn-outline-gold py-1 px-3" style="font-size:0.65rem;">Details</a>
            </div>
          </div>
        </div>
      </div>

      <!-- ── Beverages ── -->
      <div class="col-md-6 col-lg-4" data-category="beverages">
        <div class="food-card">
          <div style="overflow:hidden;"><img src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&q=80" alt="Gold Shake" class="food-card-img" loading="lazy"></div>
          <div class="food-card-badge">Signature</div>
          <div class="food-card-body">
            <div class="food-card-category">Luxury Milkshake</div>
            <div class="food-card-title">Gold Leaf Shake</div>
            <div class="food-card-desc">Belgian dark chocolate, Madagascar vanilla, edible 24k gold leaf, whipped cream.</div>
            <div class="food-card-footer">
              <div class="food-card-price"><span class="currency">₹</span>399</div>
              <a href="{{ '/menu/' | relative_url }}" class="btn-outline-gold py-1 px-3" style="font-size:0.65rem;">Details</a>
            </div>
          </div>
        </div>
      </div>

      <!-- ── Desserts ── -->
      <div class="col-md-6 col-lg-4" data-category="desserts">
        <div class="food-card">
          <div style="overflow:hidden;"><img src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80" alt="Fondant" class="food-card-img" loading="lazy"></div>
          <div class="food-card-body">
            <div class="food-card-category">Artisan Dessert</div>
            <div class="food-card-title">Dark Chocolate Fondant</div>
            <div class="food-card-desc">85% Valrhona chocolate, molten core, vanilla bean ice cream, gold dust.</div>
            <div class="food-card-footer">
              <div class="food-card-price"><span class="currency">₹</span>349</div>
              <a href="{{ '/menu/' | relative_url }}" class="btn-outline-gold py-1 px-3" style="font-size:0.65rem;">Details</a>
            </div>
          </div>
        </div>
      </div>

      <!-- ── Wraps ── -->
      <div class="col-md-6 col-lg-4" data-category="wraps">
        <div class="food-card">
          <div style="overflow:hidden;"><img src="https://images.unsplash.com/photo-1600335895229-6e75511892c8?w=600&q=80" alt="Saffron Wrap" class="food-card-img" loading="lazy"></div>
          <div class="food-card-body">
            <div class="food-card-category">Luxury Wrap</div>
            <div class="food-card-title">Saffron Chicken Wrap</div>
            <div class="food-card-desc">Saffron-marinated chicken, pomegranate, mint chutney, labneh, charcoal flatbread.</div>
            <div class="food-card-footer">
              <div class="food-card-price"><span class="currency">₹</span>549</div>
              <a href="{{ '/menu/' | relative_url }}" class="btn-outline-gold py-1 px-3" style="font-size:0.65rem;">Details</a>
            </div>
          </div>
        </div>
      </div>

    </div><!-- /row -->
  </div>
</section>
