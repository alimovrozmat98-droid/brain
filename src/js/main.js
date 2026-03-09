const revealElements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((el) => observer.observe(el));

const counters = document.querySelectorAll('[data-counter]');
let countersStarted = false;

const animateCounters = () => {
  if (countersStarted) return;
  countersStarted = true;

  counters.forEach((counter) => {
    const target = Number(counter.dataset.counter);
    const duration = 1400;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      counter.textContent = Math.floor(progress * target).toString();
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  });
};

const heroStats = document.querySelector('.hero__stats');
if (heroStats) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) animateCounters();
      });
    },
    { threshold: 0.4 }
  );

  counterObserver.observe(heroStats);
}

class Slider {
  constructor(root, interval = 5000) {
    this.root = root;
    this.track = root.querySelector('.slider__track');
    this.slides = Array.from(this.track.children);
    this.prev = root.querySelector('.slider__btn--prev');
    this.next = root.querySelector('.slider__btn--next');
    this.dotsWrap = root.querySelector('.slider__dots');
    this.index = 0;
    this.interval = interval;

    this.setup();
    this.bind();
    this.start();
  }

  setup() {
    this.slides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.className = 'slider__dot';
      dot.setAttribute('aria-label', `Slide ${idx + 1}`);
      if (idx === 0) dot.classList.add('active');
      dot.addEventListener('click', () => {
        this.go(idx);
        this.restart();
      });
      this.dotsWrap.appendChild(dot);
    });

    this.update();
  }

  bind() {
    this.next.addEventListener('click', () => {
      this.go(this.index + 1);
      this.restart();
    });

    this.prev.addEventListener('click', () => {
      this.go(this.index - 1);
      this.restart();
    });
  }

  go(nextIndex) {
    const total = this.slides.length;
    this.index = (nextIndex + total) % total;
    this.update();
  }

  update() {
    this.slides.forEach((slide, idx) => {
      slide.classList.toggle('active', idx === this.index);
      slide.style.display = idx === this.index ? 'block' : 'none';
    });

    const dots = this.dotsWrap.querySelectorAll('.slider__dot');
    dots.forEach((dot, idx) => dot.classList.toggle('active', idx === this.index));
  }

  start() {
    this.timer = setInterval(() => this.go(this.index + 1), this.interval);
  }

  restart() {
    clearInterval(this.timer);
    this.start();
  }
}

const sliders = document.querySelectorAll('[data-slider]');
sliders.forEach((slider) => new Slider(slider, slider.dataset.slider === 'reviews' ? 6500 : 5000));

const navToggle = document.querySelector('.nav__toggle');
const navMenu = document.querySelector('.nav__menu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navMenu.classList.remove('open'));
  });
}

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const button = contactForm.querySelector('button');
    button.textContent = 'Yuborildi';
    button.disabled = true;
    setTimeout(() => {
      contactForm.reset();
      button.disabled = false;
      button.textContent = 'Yuborish';
    }, 1600);
  });
}
