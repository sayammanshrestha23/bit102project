/* ============================================================
   ExploreMyMalaysia - Main JavaScript + jQuery
   BIT102 Assignment 2
   ============================================================ */

$(document).ready(function () {

  /* ── Navbar: sticky scroll effect ── */
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 50) {
      $('.navbar').addClass('scrolled');
    } else {
      $('.navbar').removeClass('scrolled');
    }

    /* Back-to-top button visibility */
    if ($(this).scrollTop() > 400) {
      $('.back-to-top').addClass('visible');
    } else {
      $('.back-to-top').removeClass('visible');
    }
  });

  /* ── Mobile nav toggle ── */
  $('.navbar-toggle').on('click', function () {
    $('.navbar-links').toggleClass('open');
  });

  /* ── Close mobile nav on link click ── */
  $('.navbar-links a').on('click', function () {
    $('.navbar-links').removeClass('open');
  });

  /* ── Back-to-top click ── */
  $('.back-to-top').on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 600);
  });

  /* ── Hero Slideshow ── */
  var currentSlide = 0;
  var slides = $('.hero-slide');
  var dots = $('.hero-dot');
  var slideInterval;

  function goToSlide(n) {
    slides.eq(currentSlide).removeClass('active');
    dots.eq(currentSlide).removeClass('active');
    currentSlide = (n + slides.length) % slides.length;
    slides.eq(currentSlide).addClass('active');
    dots.eq(currentSlide).addClass('active');
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function startSlideshow() {
    slideInterval = setInterval(nextSlide, 5000);
  }

  if (slides.length > 0) {
    slides.eq(0).addClass('active');
    dots.eq(0).addClass('active');
    startSlideshow();

    dots.on('click', function () {
      clearInterval(slideInterval);
      goToSlide($(this).index());
      startSlideshow();
    });
  }

  /* ── Testimonials slider ── */
  var currentTestimonial = 0;
  var testimonials = $('.testimonial-slide');

  function showTestimonial(n) {
    testimonials.removeClass('active');
    currentTestimonial = (n + testimonials.length) % testimonials.length;
    testimonials.eq(currentTestimonial).addClass('active');
  }

  if (testimonials.length > 0) {
    testimonials.eq(0).addClass('active');
    setInterval(function () { showTestimonial(currentTestimonial + 1); }, 4500);

    $('#testimonial-prev').on('click', function () { showTestimonial(currentTestimonial - 1); });
    $('#testimonial-next').on('click', function () { showTestimonial(currentTestimonial + 1); });
  }

  /* ── Destination card filter ── */
  $('.filter-btn').on('click', function () {
    var filter = $(this).data('filter');
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');

    if (filter === 'all') {
      $('.dest-card').fadeIn(300);
    } else {
      $('.dest-card').each(function () {
        if ($(this).data('category') === filter) {
          $(this).fadeIn(300);
        } else {
          $(this).fadeOut(200);
        }
      });
    }
  });

  /* ── Accordion (FAQ) ── */
  $('.accordion-header').on('click', function () {
    var body = $(this).next('.accordion-body');
    var isOpen = $(this).hasClass('open');

    // Close all
    $('.accordion-header').removeClass('open');
    $('.accordion-body').removeClass('open').slideUp(250);

    if (!isOpen) {
      $(this).addClass('open');
      body.addClass('open').slideDown(300);
    }
  });

  /* ── Itinerary builder ── */
  $('#add-day-btn').on('click', function () {
    var dest = $('#plan-dest').val().trim();
    var day = $('#plan-day').val();
    var activity = $('#plan-activity').val().trim();

    if (!dest || !activity) {
      showToast('Please fill in destination and activity!', 'warning');
      return;
    }

    var dayBlock = $(
      '<div class="day-block">' +
        '<h4>Day ' + day + ' — ' + dest + '</h4>' +
        '<ul><li>' + activity + '</li></ul>' +
      '</div>'
    );

    $('#itinerary-output').append(dayBlock);
    $('#plan-activity').val('');
    showToast('Activity added to your itinerary!');
  });

  $('#clear-plan-btn').on('click', function () {
    $('#itinerary-output').empty();
    showToast('Itinerary cleared.');
  });

  /* ── Contact form submission ── */
  $('#contact-form').on('submit', function (e) {
    e.preventDefault();
    var name = $('#contact-name').val().trim();
    if (name) {
      showToast('Thank you, ' + name + '! Your message has been sent.');
      this.reset();
    }
  });

  /* ── Newsletter signup ── */
  $('#newsletter-form').on('submit', function (e) {
    e.preventDefault();
    var email = $(this).find('input[type="email"]').val();
    if (email) {
      showToast('Subscribed! Welcome to ExploreMyMalaysia.');
      this.reset();
    }
  });

  /* ── Counter animation (stats) ── */
  function animateCounters() {
    $('.counter').each(function () {
      var $this = $(this);
      var target = parseInt($this.data('target'));
      $({ count: 0 }).animate({ count: target }, {
        duration: 1800,
        easing: 'swing',
        step: function () {
          $this.text(Math.ceil(this.count).toLocaleString());
        },
        complete: function () {
          $this.text(target.toLocaleString());
        }
      });
    });
  }

  /* Trigger counter when stats section in view */
  var statsAnimated = false;
  $(window).on('scroll', function () {
    if (!statsAnimated && $('.stats-strip').length) {
      var statsTop = $('.stats-strip').offset().top;
      if ($(window).scrollTop() + $(window).height() > statsTop + 100) {
        statsAnimated = true;
        animateCounters();
      }
    }
  });

  /* ── Active nav link highlight ── */
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  $('.navbar-links a').each(function () {
    var href = $(this).attr('href');
    if (href === currentPage) {
      $(this).addClass('active');
    }
  });

  /* ── Smooth scroll for anchor links ── */
  $('a[href^="#"]').on('click', function (e) {
    var target = $(this).attr('href');
    if ($(target).length) {
      e.preventDefault();
      $('html, body').animate({ scrollTop: $(target).offset().top - 80 }, 600);
    }
  });

  /* ── Toast notification helper ── */
  function showToast(message, type) {
    var bgColor = type === 'warning' ? '#E67E22' : '#27AE60';
    var toast = $('<div class="toast">' + message + '</div>').css('background-color', bgColor);
    $('body').append(toast);
    setTimeout(function () { toast.addClass('show'); }, 10);
    setTimeout(function () {
      toast.removeClass('show');
      setTimeout(function () { toast.remove(); }, 400);
    }, 3000);
  }

  /* ── Image lazy-load with fade-in ── */
  $('img[data-src]').each(function () {
    var $img = $(this);
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          $img.attr('src', $img.data('src')).css('opacity', 0)
            .animate({ opacity: 1 }, 400);
          observer.disconnect();
        }
      });
    });
    observer.observe(this);
  });

});
