---
layout: default
title: "Contact"
description: "Get in touch with Aurum Bites — reservations, catering enquiries, and feedback welcome."
permalink: /contact/
---

{% include page-header.html
   label="Get In Touch"
   title="Let's <span class='text-gold'>Connect</span>"
   subtitle="Reservations, private dining, catering, or just to say hello."
   image="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80"
%}

<section class="section-pad">
  <div class="container">
    <div class="row g-5">

      <!-- Contact Form -->
      <div class="col-lg-7 reveal-left">
        <span class="section-label">Send a Message</span>
        <h2 class="mb-4">We'd Love to <span class="text-gold">Hear from You</span></h2>

        <form id="contactForm" class="form-luxury" action="#" method="post">
          <div class="row g-3">
            <div class="col-md-6">
              <label for="name">Full Name</label>
              <input type="text" id="name" name="name" class="form-control" placeholder="Your name" required>
            </div>
            <div class="col-md-6">
              <label for="email">Email Address</label>
              <input type="email" id="email" name="email" class="form-control" placeholder="your@email.com" required>
            </div>
            <div class="col-md-6">
              <label for="phone">Phone Number</label>
              <input type="tel" id="phone" name="phone" class="form-control" placeholder="+91 XXXXX XXXXX">
            </div>
            <div class="col-md-6">
              <label for="subject">Subject</label>
              <select id="subject" name="subject" class="form-select" required>
                <option value="" disabled selected>Select a topic</option>
                <option>Table Reservation</option>
                <option>Private Dining / Events</option>
                <option>Catering Enquiry</option>
                <option>Feedback</option>
                <option>Partnership / Media</option>
                <option>Other</option>
              </select>
            </div>
            <div class="col-md-6">
              <label for="date">Preferred Date</label>
              <input type="date" id="date" name="date" class="form-control">
            </div>
            <div class="col-md-6">
              <label for="guests">Number of Guests</label>
              <input type="number" id="guests" name="guests" class="form-control" placeholder="2" min="1" max="200">
            </div>
            <div class="col-12">
              <label for="message">Message</label>
              <textarea id="message" name="message" class="form-control" rows="5" placeholder="Tell us what you need..." required></textarea>
            </div>
            <div class="col-12">
              <button type="submit" class="btn-luxury w-100"><span>Send Message ✦</span></button>
            </div>
          </div>
        </form>
      </div>

      <!-- Contact Info -->
      <div class="col-lg-5 reveal-right">
        <span class="section-label">Visit Us</span>
        <h3 class="text-white mb-4">Find <span class="text-gold">Aurum Bites</span></h3>

        <div class="glass-card mb-3">
          <div style="display:flex;gap:1rem;align-items:flex-start;">
            <div style="color:var(--gold);font-size:1.25rem;margin-top:0.1rem;"><i class="bi bi-geo-alt-fill"></i></div>
            <div>
              <div style="font-family:var(--font-accent);font-size:0.65rem;letter-spacing:0.2em;color:var(--gold);text-transform:uppercase;margin-bottom:0.4rem;">Address</div>
              <p style="margin:0;font-size:0.9rem;color:var(--white-off);">{{ site.brand.address }}</p>
            </div>
          </div>
        </div>

        <div class="glass-card mb-3">
          <div style="display:flex;gap:1rem;align-items:flex-start;">
            <div style="color:var(--gold);font-size:1.25rem;"><i class="bi bi-telephone-fill"></i></div>
            <div>
              <div style="font-family:var(--font-accent);font-size:0.65rem;letter-spacing:0.2em;color:var(--gold);text-transform:uppercase;margin-bottom:0.4rem;">Phone</div>
              <a href="tel:{{ site.brand.phone }}" style="color:var(--white-off);font-size:0.9rem;">{{ site.brand.phone }}</a>
            </div>
          </div>
        </div>

        <div class="glass-card mb-3">
          <div style="display:flex;gap:1rem;align-items:flex-start;">
            <div style="color:var(--gold);font-size:1.25rem;"><i class="bi bi-envelope-fill"></i></div>
            <div>
              <div style="font-family:var(--font-accent);font-size:0.65rem;letter-spacing:0.2em;color:var(--gold);text-transform:uppercase;margin-bottom:0.4rem;">Email</div>
              <a href="mailto:{{ site.brand.email }}" style="color:var(--white-off);font-size:0.9rem;">{{ site.brand.email }}</a>
            </div>
          </div>
        </div>

        <div class="glass-card mb-4">
          <div style="display:flex;gap:1rem;align-items:flex-start;">
            <div style="color:var(--gold);font-size:1.25rem;"><i class="bi bi-clock-fill"></i></div>
            <div>
              <div style="font-family:var(--font-accent);font-size:0.65rem;letter-spacing:0.2em;color:var(--gold);text-transform:uppercase;margin-bottom:0.4rem;">Hours</div>
              <p style="margin:0;font-size:0.9rem;color:var(--white-off);">{{ site.brand.hours }}</p>
            </div>
          </div>
        </div>

        <!-- Google Maps Embed -->
        <div style="border-radius:var(--radius-md);overflow:hidden;border:1px solid rgba(201,168,76,0.2);">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.5476290088627!2d72.82897461488865!3d19.05997928710695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9b888ae67fd%3A0x1f71b51d9c6e3a89!2sBandra%20West%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin"
            width="100%" height="260" style="border:0;filter:grayscale(100%) invert(90%) contrast(90%);"
            allowfullscreen="" loading="lazy" title="Aurum Bites Location">
          </iframe>
        </div>
      </div>

    </div>
  </div>
</section>
