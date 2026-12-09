"use strict";
$(document).ready(function () {
  // preloader
  $("#preloader").delay(400).fadeOut("slow");
  // countdown
  var $timer_countdown = $("#timer-countdown");
  $timer_countdown.countdown("2026/11/10 23:59:59", function (event) {
    $timer_countdown.find(".days").html(event.strftime("%D"));
    $timer_countdown.find(".hours").html(event.strftime("%H"));
    $timer_countdown.find(".minutes").html(event.strftime("%M"));
    $timer_countdown.find(".seconds").html(event.strftime("%S"));
    })
    .on(
      "finish.countdown",
      function () {}
  );
  // add smooth scrolling to all links
  $("a").on('click', function (event) {
    // Make sure this.hash has a value before overriding default behavior
    if (this.hash !== "") {
      // Prevent default anchor click behavior
      event.preventDefault();
      // Store hash
      var hash = this.hash;
      // Using jQuery's animate() method to add smooth page scroll
      // The optional number (800) specifies the number of milliseconds it takes to scroll to the specified area
      $('html, body').animate({
        scrollTop: $(hash).offset().top
      }, 800, function () {
        // Add hash (#) to URL when done scrolling (default click behavior)
        window.location.hash = hash;
      });
    } // End if
  });
  // Show dropdown when clicked
  $('#header-btn').on('click', function (e) {
    $('#header-menu').toggleClass('active');
    $('.nav-btn').toggleClass('active');
  });
  // Hide menu after clicking submenu item
  $('.dropdown-menu li').on('click', function (e) {
    $('#header-menu').removeClass('active');
    $('.nav-btn').removeClass('active');
  });
  // Hide menu after clicking nav item
  $('.mobil-link').on('click', function (e) {
    $('#header-menu').removeClass('active');
    $('.nav-btn').removeClass('active');
  });
  // tabs
  // function initializeTabs(tabContainer) {
  //   $(tabContainer + ' .tab-box').slice(1).hide();
  //   $(tabContainer + ' .tab-container li').eq(0).addClass('selected');
  //   $(tabContainer + ' .tab-container li a').click(function (e) {
  //     e.preventDefault();
  //     var content = $($(this).data('value')).fadeIn();
  //     $(this).parent().addClass('selected');
  //     $(this).parent().siblings().removeClass('selected');
  //     $(content).show();
  //     $(content).siblings('.tab-box').hide();
  //   });
  // }
  // initializeTabs('#programme');
  // backtop
  $(window).scroll(function () {
    if ($(this).scrollTop() > 50) {
      $(".backtop").fadeIn();
    } else {
      $(".backtop").fadeOut();
    }
  });
  // scroll body to 0px on click
  $(".backtop").click(function () {
    $("body,html").animate(
      {
        scrollTop: 0,
      },
      400
    );
    return false;
  });
  // owl carousel
  $('.single').owlCarousel({
    items:1,
    margin: 8,
    autoplay: false,
    autoHeight: true,
    autoplayHoverPause: true,
    dots: true,
    smartSpeed:450
  });
  // weather carousel
  const owl = $('#weather-carousel');
  owl.owlCarousel({
    loop: false,
    margin: 8,
    nav: true,
    dots: true,
    nav: false,
    responsive: {
      0: {
        items: 1,
      },
      600: {
        items: 4,
      },
      1000: {
        items: 4,
        mouseDrag: false
      }
    }
  });
  // Función para cargar los datos del clima
  function loadWeatherData() {
    const apiKey = 'fd591e3ecc2d0623a2d6bb7426238c4c';
    const city = 'Mérida, MX';
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&lang=es&appid=${apiKey}`;
    $.ajax({
      url: url,
      method: 'GET',
      success: function (data) {
        displayWeather(data);
      },
      error: function (error) {
        console.error('Error fetching weather data:', error);
        $('#weather-carousel').html('<p class="error-message">Error al cargar los datos del clima. Inténtalo de nuevo más tarde.</p>');
      }
    });
  }
  function displayWeather(data) {
    const weatherCarousel = $('#weather-carousel');
    weatherCarousel.trigger('destroy.owl.carousel');
    weatherCarousel.empty();
    const dailyForecasts = data.list.filter((forecast, index) => index % 8 === 0);
    dailyForecasts.forEach(forecast => {
      const date = new Date(forecast.dt * 1000);
      const day = date.toLocaleDateString('es-ES', { weekday: 'long' });
      const temp = forecast.main.temp.toFixed(0);
      const description = forecast.weather[ 0 ].description;
      const icon = forecast.weather[ 0 ].icon;

      const weatherDay = `
        <div class="mx-auto w-50p md:w-80p">
          <div class="bg-gradient-1 u-round-full p-1 mb-2">
            <img width="80%" class="img-strech u-center" src="https://openweathermap.org/themes/openweathermap/assets/vendor/owm/img/widgets/${icon}.png" alt="${description}">
          </div>
          <p class="uppercase font-bold m-0">${day}</p>
          <p class="text-xl font-bold m-0">${temp} °C</p>
          <p class="text-sm blue-alt leading-tight m-0">${description}</p>
        </div>`;

      weatherCarousel.append(weatherDay);
    });

    // Reinicializar el carrusel con los nuevos elementos
    weatherCarousel.owlCarousel({
      loop: false,
      margin: 16,
      nav: true,
      dots: true,
      nav: false,
      responsive: {
        0: {
          items: 1,
        },
        600: {
          items: 4,
        },
        1000: {
          items: 4,
          mouseDrag: false
        }
      }
    });
  }
  // Cargar los datos del clima al iniciar la página
  loadWeatherData();
  // Opcional: Actualizar los datos cada 30 minutos
  setInterval(loadWeatherData, 30 * 60 * 1000);
   //zoomist
  $('.zoomist-container').each(function() {
    new Zoomist(this, {
      maxScale: 4,
      bounds: true,
      slider: true,
      zoomer: true
    });
  });
});
