/* ============================================================
   PORTFOLIO JAVASCRIPT — script.js
   
   What this file does (in order):
   1.  Custom Cursor
   2.  Navbar — scroll effect & active link
   3.  Mobile Hamburger Menu
   4.  Hero Role Word Switcher (typing effect)
   5.  Scroll Reveal Animations (Intersection Observer)
   6.  Animated Counter (stats numbers)
   7.  Skill Bar Animation
   8.  Skills Tab Switcher
   9.  Project Filter
   10. Contact Form Handler
   11. Scroll-To-Top Button
   12. Smooth Scroll for all anchor links
============================================================ */

/* ============================================================
   Wait for the full HTML to load before running JS
============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  /* ===========================================================
     1. CUSTOM CURSOR
     Two elements:
     - .cursor       → snaps directly to mouse position
     - .cursor-follower → lags slightly behind (smooth feel)
  =========================================================== */
  const cursor         = document.getElementById('cursor');
  const cursorFollower = document.getElementById('cursorFollower');

  // Only run custom cursor on non-touch devices
  if (window.matchMedia('(pointer: fine)').matches) {

    // Track mouse and move cursor
    document.addEventListener('mousemove', (e) => {
      // cursor snaps immediately
      cursor.style.left = e.clientX + 'px';
      cursor.style.top  = e.clientY + 'px';

      // Follower uses CSS transition for the lag effect
      cursorFollower.style.left = e.clientX + 'px';
      cursorFollower.style.top  = e.clientY + 'px';
    });

    // When hovering clickable elements → grow the follower
    const hoverTargets = document.querySelectorAll(
      'a, button, .skill-card, .project-card, .stat-card'
    );
    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => cursorFollower.classList.add('hovering'));
      el.addEventListener('mouseleave', () => cursorFollower.classList.remove('hovering'));
    });
  } else {
    // Hide custom cursors on touch devices
    if (cursor)         cursor.style.display = 'none';
    if (cursorFollower) cursorFollower.style.display = 'none';
  }


  /* ===========================================================
     2. NAVBAR — scroll effect + active link highlight
  =========================================================== */
  const navbar   = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Add .scrolled class to navbar after scrolling 50px
  // This triggers the glass background effect in CSS
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Highlight the nav link for the currently visible section
    highlightActiveNavLink();

    // Show/hide scroll-to-top button
    handleScrollTopButton();
  });

  function highlightActiveNavLink() {
    let currentSection = '';

    sections.forEach(section => {
      // If user has scrolled past the top of this section
      if (window.scrollY >= section.offsetTop - 120) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      // If this link's href matches the current section, mark active
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  }


  /* ===========================================================
     3. MOBILE HAMBURGER MENU
  =========================================================== */
  const hamburger      = document.getElementById('hamburger');
  const mobileNavLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    // Toggle open/active classes
    hamburger.classList.toggle('active');
    mobileNavLinks.classList.toggle('open');
  });

  // Close mobile menu when a link is clicked
  mobileNavLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileNavLinks.classList.remove('open');
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) {
      hamburger.classList.remove('active');
      mobileNavLinks.classList.remove('open');
    }
  });


  /* ===========================================================
     4. HERO ROLE WORD SWITCHER
     Cycles through words like "Web Apps", "UI Designs", etc.
  =========================================================== */
  const roleWords = document.querySelectorAll('.role-word');
  let currentWordIndex = 0;

  function switchWord() {
    // Hide current word
    roleWords[currentWordIndex].classList.remove('active');

    // Move to next word (loop back to 0 at the end)
    currentWordIndex = (currentWordIndex + 1) % roleWords.length;

    // Show next word
    roleWords[currentWordIndex].classList.add('active');
  }

  // Switch every 2.5 seconds
  if (roleWords.length > 0) {
    setInterval(switchWord, 2500);
  }


  /* ===========================================================
     5. SCROLL REVEAL ANIMATIONS
     Uses Intersection Observer API — a modern, performant
     way to detect when elements enter the viewport.
     
     How it works:
     - Elements start invisible (CSS: opacity: 0, transform: translateY/X)
     - When they scroll into view, we add .visible class
     - CSS transition plays the animation
  =========================================================== */
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Element is visible → add class to trigger CSS animation
        entry.target.classList.add('visible');
        // Stop observing once revealed (saves memory)
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,   // Trigger when 10% of element is visible
    rootMargin: '0px 0px -50px 0px'  // Offset: trigger 50px before bottom
  });

  revealElements.forEach(el => revealObserver.observe(el));


  /* ===========================================================
     6. ANIMATED COUNTERS (Stats: "2+", "15+", etc.)
     Numbers count up from 0 to their target value.
  =========================================================== */
  const statNumbers = document.querySelectorAll('.stat-number');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.getAttribute('data-target'));
        animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => counterObserver.observe(el));

  /**
   * Animates a number from 0 to `target`
   * @param {HTMLElement} el - The element to update
   * @param {number} target  - The final value
   */
  function animateCounter(el, target) {
    let current  = 0;
    const duration = 1500;           // ms — total animation time
    const steps  = 60;               // frames
    const increment = target / steps;
    const interval = duration / steps;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.round(current);
    }, interval);
  }


  /* ===========================================================
     7. SKILL BAR ANIMATION
     When skill cards scroll into view, their progress bars
     animate from 0% to the value in data-width attribute.
  =========================================================== */
  const skillFills = document.querySelectorAll('.skill-fill');

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill      = entry.target;
        const targetWidth = fill.getAttribute('data-width');
        // Small delay so the card reveal animation finishes first
        setTimeout(() => {
          fill.style.width = targetWidth + '%';
        }, 300);
        skillObserver.unobserve(fill);
      }
    });
  }, { threshold: 0.3 });

  skillFills.forEach(fill => skillObserver.observe(fill));


  /* ===========================================================
     8. SKILLS TAB SWITCHER
     Frontend / Backend / Tools tabs
  =========================================================== */
  const tabBtns   = document.querySelectorAll('.tab-btn');
  const skillPanels = document.querySelectorAll('.skills-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      // Remove active from all buttons and panels
      tabBtns.forEach(b => b.classList.remove('active'));
      skillPanels.forEach(p => p.classList.remove('active'));

      // Activate the clicked button
      btn.classList.add('active');

      // Show the matching panel
      const targetPanel = document.getElementById(`tab-${targetTab}`);
      if (targetPanel) {
        targetPanel.classList.add('active');

        // Re-trigger skill bar animations for the newly shown panel
        targetPanel.querySelectorAll('.skill-fill').forEach(fill => {
          fill.style.width = '0%'; // Reset first
          const targetWidth = fill.getAttribute('data-width');
          setTimeout(() => {
            fill.style.width = targetWidth + '%';
          }, 100);
        });

        // Re-trigger reveal animations for the new panel's cards
        targetPanel.querySelectorAll('.skill-card').forEach((card, i) => {
          card.style.opacity    = '0';
          card.style.transform  = 'translateY(30px)';
          setTimeout(() => {
            card.style.opacity   = '1';
            card.style.transform = 'translateY(0)';
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
          }, i * 80);
        });
      }
    });
  });


  /* ===========================================================
     9. PROJECT FILTER
     Click "Web App", "UI/UX", etc. to filter visible projects
  =========================================================== */
  const filterBtns  = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Show/hide cards based on data-category attribute
      projectCards.forEach((card, index) => {
        const category = card.getAttribute('data-category');

        // "all" shows everything; otherwise match category
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
          // Staggered fade-in animation
          card.style.opacity   = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity   = '1';
            card.style.transform = 'translateY(0)';
          }, index * 80);
        } else {
          // Hide cards that don't match
          card.style.opacity   = '0';
          card.style.transform = 'scale(0.9)';
          setTimeout(() => {
            card.classList.add('hidden');
          }, 300);
        }
      });
    });
  });


  /* ===========================================================
     10. CONTACT FORM HANDLER
     
     Option A (current): Simulates a send with a fake delay.
                         Good for portfolio demo.
     
     Option B: To actually send emails FREE, sign up at
               https://formsubmit.co/ and change the form's
               action attribute to:
               action="https://formsubmit.co/YOUR@EMAIL.COM"
               method="POST"
               Then remove this JS handler.
  =========================================================== */
  const contactForm = document.getElementById('contactForm');
  const formStatus  = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault(); // Prevent default page reload

      const submitBtn = contactForm.querySelector('button[type="submit"]');

      // Show loading state on button
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      submitBtn.disabled  = true;

      // ---- OPTION A: Fake send (demo only) ----
      // Simulate network delay
      await delay(2000);

      // Show success message
      submitBtn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
      submitBtn.disabled  = false;
      formStatus.className    = 'form-status success';
      formStatus.textContent  = '✅ Message sent! I\'ll get back to you soon.';
      contactForm.reset();

      // Hide status after 5 seconds
      setTimeout(() => {
        formStatus.style.display = 'none';
        formStatus.className = 'form-status';
      }, 5000);

      // ---- OPTION B: Real email via EmailJS ----
      // Install: https://www.emailjs.com/ (free tier = 200 emails/month)
      // 1. Create account → get Service ID, Template ID, Public Key
      // 2. Add to HTML: <script src="https://cdn.emailjs.com/dist/email.min.js"></script>
      // 3. Replace the fake send above with:
      /*
      try {
        await emailjs.sendForm(
          'YOUR_SERVICE_ID',
          'YOUR_TEMPLATE_ID',
          contactForm,
          'YOUR_PUBLIC_KEY'
        );
        formStatus.className   = 'form-status success';
        formStatus.textContent = '✅ Message sent!';
        contactForm.reset();
      } catch (err) {
        formStatus.className   = 'form-status error';
        formStatus.textContent = '❌ Failed to send. Please try again.';
      } finally {
        submitBtn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
        submitBtn.disabled  = false;
      }
      */
    });
  }

  /** Small utility: returns a promise that resolves after `ms` milliseconds */
  function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }


  /* ===========================================================
     11. SCROLL-TO-TOP BUTTON
  =========================================================== */
  const scrollTopBtn = document.getElementById('scrollTop');

  function handleScrollTopButton() {
    if (window.scrollY > 500) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  /* ===========================================================
     12. SMOOTH SCROLL FOR ANCHOR LINKS
     (Handles older browsers that don't support CSS scroll-behavior)
  =========================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navbarHeight = navbar.offsetHeight;
        const targetPos    = target.getBoundingClientRect().top + window.scrollY - navbarHeight;

        window.scrollTo({
          top:      targetPos,
          behavior: 'smooth'
        });
      }
    });
  });


  /* ===========================================================
     BONUS: Add a subtle tilt effect to the profile card
     when moving the mouse over it.
  =========================================================== */
  const profileCard = document.querySelector('.profile-card');
  if (profileCard) {
    profileCard.addEventListener('mousemove', (e) => {
      const rect   = profileCard.getBoundingClientRect();
      const centerX = rect.left + rect.width  / 2;
      const centerY = rect.top  + rect.height / 2;
      const rotateX = ((e.clientY - centerY) / rect.height) * -12;
      const rotateY = ((e.clientX - centerX) / rect.width)  *  12;

      profileCard.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    profileCard.addEventListener('mouseleave', () => {
      profileCard.style.transform = 'perspective(600px) rotateX(0deg) rotateY(0deg)';
      profileCard.style.transition = 'transform 0.5s ease';
    });
  }


  /* ===========================================================
     BONUS: Typing cursor blink on hero title
  =========================================================== */
  const titleHighlight = document.querySelector('.title-highlight');
  if (titleHighlight) {
    // Add blinking cursor after the name
    titleHighlight.style.borderRight = '3px solid var(--accent-light)';
    titleHighlight.style.paddingRight = '4px';
    // Blink animation
    let visible = true;
    setInterval(() => {
      visible = !visible;
      titleHighlight.style.borderRightColor = visible
        ? 'var(--accent-light)'
        : 'transparent';
    }, 600);
  }


  /* ===========================================================
     INIT: Run things that should happen on page load
  =========================================================== */
  highlightActiveNavLink();   // Set correct active nav link on load
  handleScrollTopButton();    // Check if scroll-top button should show

  // Log a fun message in the browser console
  console.log('%c👋 Hey there, developer!', 'font-size: 18px; color: #7c3aed; font-weight: bold;');
  console.log('%cYou found the console! Feel free to explore the code.', 'color: #9d5cf0;');

}); // End DOMContentLoadedS


