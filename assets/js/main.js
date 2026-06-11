(() => {
	const header = document.querySelector('[data-site-header]');

	const updateHeader = () => {
		if (!header) return;
		header.classList.toggle('is-scrolled', window.scrollY > 12);
	};

	updateHeader();
	window.addEventListener('scroll', updateHeader, { passive: true });

	document.querySelectorAll('[data-hero-slider]').forEach((slider) => {
		const slides = Array.from(slider.querySelectorAll('[data-slide]'));
		const dots = Array.from(slider.querySelectorAll('[data-slide-dot]'));
		const prev = slider.querySelector('[data-slide-prev]');
		const next = slider.querySelector('[data-slide-next]');
		let current = 0;
		let timer = null;

		const showSlide = (index) => {
			if (!slides.length) return;
			current = (index + slides.length) % slides.length;
			slides.forEach((slide, slideIndex) => {
				slide.classList.toggle('is-active', slideIndex === current);
			});
			dots.forEach((dot, dotIndex) => {
				dot.classList.toggle('is-active', dotIndex === current);
				dot.setAttribute('aria-selected', dotIndex === current ? 'true' : 'false');
			});
		};

		const start = () => {
			stop();
			timer = window.setInterval(() => showSlide(current + 1), 5200);
		};

		const stop = () => {
			if (timer) {
				window.clearInterval(timer);
				timer = null;
			}
		};

		prev?.addEventListener('click', () => {
			showSlide(current - 1);
			start();
		});

		next?.addEventListener('click', () => {
			showSlide(current + 1);
			start();
		});

		dots.forEach((dot) => {
			dot.addEventListener('click', () => {
				showSlide(Number(dot.dataset.slideDot || 0));
				start();
			});
		});

		slider.addEventListener('mouseenter', stop);
		slider.addEventListener('mouseleave', start);
		showSlide(0);
		start();
	});

	const revealTargets = document.querySelectorAll('.section-reveal');
	if ('IntersectionObserver' in window) {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						entry.target.classList.add('is-visible');
						observer.unobserve(entry.target);
					}
				});
			},
			{ threshold: 0.16 }
		);

		revealTargets.forEach((target) => observer.observe(target));
	} else {
		revealTargets.forEach((target) => target.classList.add('is-visible'));
	}
})();
