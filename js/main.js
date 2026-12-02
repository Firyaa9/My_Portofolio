 AOS.init({
 	duration: 800,
 	easing: 'slide'
 });

(function($) {

	"use strict";

	$(window).stellar({
    responsive: true,
    parallaxBackgrounds: true,
    parallaxElements: true,
    horizontalScrolling: false,
    hideDistantElements: false,
    scrollProperty: 'scroll'
  });


	var fullHeight = function() {

		$('.js-fullheight').css('height', $(window).height());
		$(window).resize(function(){
			$('.js-fullheight').css('height', $(window).height());
		});

	};
	fullHeight();

	// loader
	var loader = function() {
		setTimeout(function() { 
			if($('#ftco-loader').length > 0) {
				$('#ftco-loader').removeClass('show');
			}
		}, 1);
	};
	loader();

	// Scrollax
   $.Scrollax();



   // Burger Menu
	var burgerMenu = function() {

		$('body').on('click', '.js-fh5co-nav-toggle', function(event){

			event.preventDefault();

			if ( $('#ftco-nav').is(':visible') ) {
				$(this).removeClass('active');
			} else {
				$(this).addClass('active');	
			}

			
			
		});

	};
	burgerMenu();


	var onePageClick = function() {
		$(document).on('click', '#ftco-nav a[href^="#"]', function (event) {
			var href = $.attr(this, 'href');
			var target = $(href);
			if (!target.length) {
				return;
			}
			event.preventDefault();

			$('html, body').animate({
				scrollTop: target.offset().top - 70
			}, 500);

			if ($('#ftco-nav').hasClass('show')) {
				$('#ftco-nav').collapse('hide');
			}
		});
	};

	onePageClick();
	

	var carousel = function() {
		if (!$('.home-slider').length) {
			return;
		}
		$('.home-slider').owlCarousel({
	    loop:true,
	    autoplay: true,
	    margin:0,
	    animateOut: 'fadeOut',
	    animateIn: 'fadeIn',
	    nav:false,
	    autoplayHoverPause: false,
	    items: 1,
	    navText : ["<span class='ion-md-arrow-back'></span>","<span class='ion-chevron-right'></span>"],
	    responsive:{
	      0:{
	        items:1
	      },
	      600:{
	        items:1
	      },
	      1000:{
	        items:1
	      }
	    }
		});
	};
	carousel();

	$('nav .dropdown').hover(function(){
		var $this = $(this);
		$this.addClass('show');
		$this.find('> a').attr('aria-expanded', true);
		$this.find('.dropdown-menu').addClass('show');
	}, function(){
		var $this = $(this);
			$this.removeClass('show');
			$this.find('> a').attr('aria-expanded', false);
			$this.find('.dropdown-menu').removeClass('show');
	});


	$('#dropdown04').on('show.bs.dropdown', function () {
	  console.log('show');
	});

	// scroll
	var scrollWindow = function() {
		$(window).scroll(function(){
			var $w = $(this),
					st = $w.scrollTop(),
					navbar = $('.ftco_navbar'),
					sd = $('.js-scroll-wrap');

			if (st > 150) {
				if ( !navbar.hasClass('scrolled') ) {
					navbar.addClass('scrolled');	
				}
			} 
			if (st < 150) {
				if ( navbar.hasClass('scrolled') ) {
					navbar.removeClass('scrolled sleep');
				}
			} 
			if ( st > 350 ) {
				if ( !navbar.hasClass('awake') ) {
					navbar.addClass('awake');	
				}
				
				if(sd.length > 0) {
					sd.addClass('sleep');
				}
			}
			if ( st < 350 ) {
				if ( navbar.hasClass('awake') ) {
					navbar.removeClass('awake');
					navbar.addClass('sleep');
				}
				if(sd.length > 0) {
					sd.removeClass('sleep');
				}
			}
		});
	};
	scrollWindow();

	

	var counter = function() {
		
		$('#section-counter, .hero-wrap, .ftco-counter, .ftco-about').waypoint( function( direction ) {

			if( direction === 'down' && !$(this.element).hasClass('ftco-animated') ) {

				var comma_separator_number_step = $.animateNumber.numberStepFactories.separator(',')
				$('.number').each(function(){
					var $this = $(this),
						num = $this.data('number');
					$this.animateNumber(
					  {
					    number: num,
					    numberStep: comma_separator_number_step
					  }, 7000
					);
				});
				
			}

		} , { offset: '95%' } );

	}
	counter();


	var contentWayPoint = function() {
		var i = 0;
		$('.ftco-animate').waypoint( function( direction ) {

			if( direction === 'down' && !$(this.element).hasClass('ftco-animated') ) {
				
				i++;

				$(this.element).addClass('item-animate');
				setTimeout(function(){

					$('body .ftco-animate.item-animate').each(function(k){
						var el = $(this);
						setTimeout( function () {
							var effect = el.data('animate-effect');
							if ( effect === 'fadeIn') {
								el.addClass('fadeIn ftco-animated');
							} else if ( effect === 'fadeInLeft') {
								el.addClass('fadeInLeft ftco-animated');
							} else if ( effect === 'fadeInRight') {
								el.addClass('fadeInRight ftco-animated');
							} else {
								el.addClass('fadeInUp ftco-animated');
							}
							el.removeClass('item-animate');
						},  k * 50, 'easeInOutExpo' );
					});
					
				}, 100);
				
			}

		} , { offset: '95%' } );
	};
	contentWayPoint();

	// magnific popup
	$('.image-popup').magnificPopup({
    type: 'image',
    closeOnContentClick: true,
    closeBtnInside: false,
    fixedContentPos: true,
    mainClass: 'mfp-no-margins mfp-with-zoom',
     gallery: {
      enabled: true,
      navigateByImgClick: true,
      preload: [0,1]
    },
    image: {
      verticalFit: true
    },
    zoom: {
      enabled: true,
      duration: 300
    }
  });

  $('.popup-youtube, .popup-vimeo, .popup-gmaps').magnificPopup({
    disableOn: 700,
    type: 'iframe',
    mainClass: 'mfp-fade',
    removalDelay: 160,
    preloader: false,

    fixedContentPos: false
  });

	// Dark & Light Mode Toggle with localStorage persistence
	var initThemeToggle = function() {
		var STORAGE_KEY = 'portfolio-theme';
		var toggleBtn = document.getElementById('theme-toggle');
		if (!toggleBtn) {
			return;
		}

		var iconEl = toggleBtn.querySelector('.theme-icon');
		var labelEl = toggleBtn.querySelector('.theme-label');

		var applyTheme = function(theme) {
			var resolved = theme === 'light' ? 'light' : 'dark';
			document.documentElement.setAttribute('data-theme', resolved);

			if (resolved === 'light') {
				if (iconEl) iconEl.textContent = '☀️';
				if (labelEl) labelEl.textContent = 'Mode Terang';
				toggleBtn.setAttribute('aria-pressed', 'false');
				toggleBtn.setAttribute('title', 'Beralih ke Mode Gelap');
			} else {
				if (iconEl) iconEl.textContent = '🌙';
				if (labelEl) labelEl.textContent = 'Mode Gelap';
				toggleBtn.setAttribute('aria-pressed', 'true');
				toggleBtn.setAttribute('title', 'Beralih ke Mode Terang');
			}
		};

		var savedTheme = 'dark';
		try {
			savedTheme = localStorage.getItem(STORAGE_KEY) || 'dark';
		} catch (e) {
			savedTheme = 'dark';
		}
		applyTheme(savedTheme);

		toggleBtn.addEventListener('click', function() {
			var current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
			var next = current === 'light' ? 'dark' : 'light';
			applyTheme(next);
			try {
				localStorage.setItem(STORAGE_KEY, next);
			} catch (e) {
				// Ignore storage errors in restricted browsing contexts
			}
		});
	};
	initThemeToggle();

	// Real Email Submission via FormSubmit AJAX
	var initContactForm = function() {
		var TARGET_EMAIL = 'muhammadfiryahhh@gmail.com';
		var FORMSUBMIT_AJAX_URL = 'https://formsubmit.co/ajax/' + TARGET_EMAIL;

		var form = document.getElementById('contact-form');
		var feedback = document.getElementById('contact-form-feedback');
		var submitBtn = document.getElementById('contact-submit-btn');
		var nameInput = document.getElementById('contact-name');
		var emailInput = document.getElementById('contact-email');
		var subjectInput = document.getElementById('contact-subject');
		var messageInput = document.getElementById('contact-message');
		var honeyInput = form ? form.querySelector('input[name="_honey"]') : null;

		if (!form || !feedback || !submitBtn) {
			return;
		}

		var setFeedback = function(type, text, includeMailtoFallback) {
			feedback.className = 'contact-form-feedback mb-0';
			if (type) {
				feedback.classList.add('is-' + type);
			}
			feedback.textContent = text;

			if (includeMailtoFallback) {
				var space = document.createTextNode(' ');
				var link = document.createElement('a');
				link.href = 'mailto:' + TARGET_EMAIL;
				link.textContent = TARGET_EMAIL;
				feedback.appendChild(space);
				feedback.appendChild(link);
			}
		};

		var clearInvalidStates = function() {
			[nameInput, emailInput, subjectInput, messageInput].forEach(function(el) {
				if (el) el.classList.remove('is-invalid');
			});
		};

		[nameInput, emailInput, subjectInput, messageInput].forEach(function(el) {
			if (el) {
				el.addEventListener('input', function() {
					el.classList.remove('is-invalid');
				});
			}
		});

		form.addEventListener('submit', function(event) {
			event.preventDefault();
			clearInvalidStates();

			var name = (nameInput.value || '').trim();
			var email = (emailInput.value || '').trim();
			var subject = (subjectInput.value || '').trim();
			var message = (messageInput.value || '').trim();
			var honey = honeyInput ? honeyInput.value : '';
			var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

			if (name.length < 2) {
				nameInput.classList.add('is-invalid');
				nameInput.focus();
				setFeedback('error', 'Mohon masukkan nama lengkap Anda (minimal 2 karakter).', false);
				return;
			}

			if (!emailRegex.test(email)) {
				emailInput.classList.add('is-invalid');
				emailInput.focus();
				setFeedback('error', 'Mohon masukkan alamat email yang valid (contoh: nama@email.com).', false);
				return;
			}

			if (!subject) {
				subjectInput.classList.add('is-invalid');
				subjectInput.focus();
				setFeedback('error', 'Mohon isi subjek pesan Anda.', false);
				return;
			}

			if (message.length < 5) {
				messageInput.classList.add('is-invalid');
				messageInput.focus();
				setFeedback('error', 'Mohon tulis pesan minimal 5 karakter.', false);
				return;
			}

			if (window.location.protocol === 'file:') {
				setFeedback(
					'error',
					'Pengiriman otomatis memerlukan server HTTP (buka melalui http://localhost/Portofolio/ di XAMPP). Anda juga dapat mengirim email langsung ke',
					true
				);
				return;
			}

			submitBtn.disabled = true;
			submitBtn.textContent = 'Mengirim...';
			setFeedback('sending', 'Sedang mengirim pesan Anda ke ' + TARGET_EMAIL + '...', false);

			fetch(FORMSUBMIT_AJAX_URL, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json'
				},
				body: JSON.stringify({
					name: name,
					email: email,
					subject: subject,
					message: message,
					_subject: '[Portofolio] ' + subject,
					_replyto: email,
					_template: 'table',
					_honey: honey
				})
			})
			.then(function(response) {
				return response.json().then(function(data) {
					return { ok: response.ok, data: data };
				});
			})
			.then(function(result) {
				var data = result.data || {};
				var isSuccess = result.ok && (data.success === true || data.success === 'true');
				var rawMessage = String(data.message || '');

				if (isSuccess) {
					setFeedback('success', 'Pesan berhasil dikirim ke ' + TARGET_EMAIL + '! Terima kasih telah menghubungi saya.', false);
					form.reset();
				} else if (/activat/i.test(rawMessage)) {
					setFeedback(
						'sending',
						'Form memerlukan aktivasi satu kali: silakan cek kotak masuk/spam email ' + TARGET_EMAIL + ' dan klik tautan "Activate Form" dari FormSubmit, lalu kirim ulang pesan.',
						false
					);
				} else {
					setFeedback(
						'error',
						'Gagal mengirim pesan melalui server. Silakan coba lagi atau kirim email langsung ke',
						true
					);
				}
			})
			.catch(function() {
				setFeedback(
					'error',
					'Terjadi gangguan koneksi saat mengirim pesan. Pastikan internet aktif atau kirim email langsung ke',
					true
				);
			})
			.finally(function() {
				submitBtn.disabled = false;
				submitBtn.textContent = 'Kirim Pesan';
			});
		});
	};
	initContactForm();

})(jQuery);


