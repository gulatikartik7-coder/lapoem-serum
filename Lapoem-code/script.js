$(function () {

  var $grid = $('.review-wrapper');

  $grid.imagesLoaded(function () {
    $grid.masonry({
      itemSelector: '.review-card2',
      percentPosition: true,
      gutter: 26,
      gutter: window.innerWidth <= 320 ? 0 : 26
    });
  });

  $(window).on('resize', function () {
    $('.review-wrapper').masonry('layout');
  });



  $('input[name="plan"]').on('change', function () {
    $('.plan-card').removeClass('active');
    $(this).closest('.plan-card').addClass('active');
  });



  function isMobile() {
    return $(window).width() <= 425;
  }



  $('.uses-btn li').on('click', function (e) {
    e.preventDefault();

    const index = $(this).index();

    if (isMobile()) {
      if ($(this).hasClass('active')) {
        $(this).removeClass('active');
        $('.tab-panel').slideUp();
      } else {
        $('.uses-btn li').removeClass('active');
        $(this).addClass('active');
        $('.tab-panel').slideUp();
        $('.tab-panel').eq(index).slideDown();
      }
    } else {
      $('.uses-btn li').removeClass('active');
      $(this).addClass('active');
      $('.tab-panel').removeClass('active');
      $('.tab-panel').eq(index).addClass('active');
    }
  });





  $('.product-faq-toggle').on('click', function () {
    $(this).toggleClass('active');
    $('.product-faqs').slideToggle(300);
  });


  $('.faq-question').on('click', function () {
    const parent = $(this).closest('.faq-item');

    if (parent.hasClass('active')) {
      parent.removeClass('active');
      parent.find('.faq-answer').slideUp(300);
    } else {
      $('.faq-item').removeClass('active');
      $('.faq-answer').slideUp(300);

      parent.addClass('active');
      parent.find('.faq-answer').slideDown(300);
    }
  });



  $('.product-video').on('click', function () {

    const current = this;

    // stop other videos
    $('.product-video').each(function () {
      if (this !== current) {
        this.pause();
        this.currentTime = 0;
      }
    });

    // toggle play / pause
    if (current.paused) {
      current.play();
    } else {
      current.pause();
    }

  });


  $('.hamburger').on('click', function () {
    $('.mobile-sidebar').addClass('active');
    $('.mobile-overlay').fadeIn(200);
    $('.mobile-slidebar').removeClass('active');
  });

  $('.mobile-close, .mobile-overlay').on('click', function () {
    $('.mobile-sidebar').removeClass('active');
    $('.mobile-overlay').fadeOut(200);
  });

  $('.acc-title').on('click', function () {
    const content = $(this).next();

    $('.acc-content').not(content).slideUp();
    $('.acc-title').not(this).removeClass('active');

    content.slideToggle();
    $(this).toggleClass('active');
  });



  $(".accoudian-header").on("click", function () {
    const $panel = $(this).next(".tab-panel");
    const $icon = $(this).find(".header-icon");

    if ($panel.is(":visible")) {

      $panel.slideUp().removeClass("active");
      $icon.removeClass("rotate");
    } else {

      $(".tab-panel").slideUp().removeClass("active");
      $(".header-icon").removeClass("rotate");


      $panel.slideDown().addClass("active");
      $icon.addClass("rotate");
    }
  });
});