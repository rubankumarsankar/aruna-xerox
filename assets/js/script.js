document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const menuBtn = document.querySelector('.menu-btn');
  const overlayMenu = document.querySelector('.overlay-menu');
  const menuSpans = document.querySelectorAll('.menu-btn span');

  if (menuBtn && overlayMenu) {
    menuBtn.addEventListener('click', () => {
      const isActive = overlayMenu.classList.toggle('active');
      
      // Animate hamburger to X
      if (isActive) {
        menuSpans[0].style.transform = 'translateY(7px) rotate(45deg)';
        menuSpans[1].style.opacity = '0';
        menuSpans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
        document.body.style.overflow = 'hidden'; // Prevent scrolling
      } else {
        menuSpans[0].style.transform = 'none';
        menuSpans[1].style.opacity = '1';
        menuSpans[2].style.transform = 'none';
        document.body.style.overflow = 'auto';
      }
    });
  }

  // Set active nav link based on current page
  const currentPath = window.location.pathname;
  const navItems = document.querySelectorAll('.overlay-links a');
  
  navItems.forEach(item => {
    const itemPath = item.getAttribute('href');
    if (currentPath.endsWith(itemPath) || (currentPath.endsWith('/') && itemPath === 'index.html')) {
      item.classList.add('active');
    }
  });

  // Scroll Animations using Intersection Observer
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // observer.unobserve(entry.target); // Uncomment to animate only once
      }
    });
  };
  
  const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };
  
  const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
  
  revealElements.forEach(el => {
    revealObserver.observe(el);
  });
});
