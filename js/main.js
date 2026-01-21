/**
 * Villa Silvestre - Main JavaScript
 * Premium Vacation Rental Website with Airbnb-style Calendar
 */

// ===================================
// Configuration
// ===================================
const CONFIG = {
  pricePerNight: 780,
  currency: 'USD',
  minNights: 2,
  whatsappNumber: '18097134387',
  propertyName: 'Villa Silvestre'
};

// ===================================
// DOM Elements
// ===================================
const header = document.getElementById('header');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
const mobileMenuClose = document.getElementById('mobileMenuClose');
const mobileMenuLinks = document.querySelectorAll('.mobile-menu-links a');
const galleryItems = document.querySelectorAll('.gallery-item');
const galleryTabs = document.querySelectorAll('.gallery-tab');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const bookingForm = document.getElementById('bookingForm');
const contactForm = document.getElementById('contactForm');
const fadeElements = document.querySelectorAll('.fade-in');

// Calendar Elements
const calendarDays = document.getElementById('calendarDays');
const calendarMonth = document.getElementById('calendarMonth');
const prevMonthBtn = document.getElementById('prevMonth');
const nextMonthBtn = document.getElementById('nextMonth');
const checkinDisplay = document.getElementById('checkinDisplay');
const checkoutDisplay = document.getElementById('checkoutDisplay');
const checkinInput = document.getElementById('bookingCheckin');
const checkoutInput = document.getElementById('bookingCheckout');
const nightsDisplay = document.getElementById('nightsDisplay');
const nightsCount = document.getElementById('nightsCount');
const bookingTotal = document.getElementById('bookingTotal');
const totalAmount = document.getElementById('totalAmount');

// Gallery images for lightbox
let visibleGalleryItems = [];
let currentImageIndex = 0;

// Calendar State
let currentDate = new Date();
let selectedCheckin = null;
let selectedCheckout = null;
let isSelectingCheckout = false;

// ===================================
// Header Scroll Effect
// ===================================
function handleScroll() {
  if (window.scrollY > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleScroll);

// ===================================
// Mobile Menu
// ===================================
function openMobileMenu() {
  mobileMenu.classList.add('active');
  mobileMenuOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  mobileMenu.classList.remove('active');
  mobileMenuOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

mobileMenuBtn.addEventListener('click', openMobileMenu);
mobileMenuClose.addEventListener('click', closeMobileMenu);
mobileMenuOverlay.addEventListener('click', closeMobileMenu);

mobileMenuLinks.forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

// ===================================
// Smooth Scrolling
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const headerHeight = header.offsetHeight;
      const targetPosition = target.offsetTop - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ===================================
// Gallery Tabs Filter
// ===================================
function filterGallery(category) {
  const items = document.querySelectorAll('.gallery-item');

  items.forEach(item => {
    const itemCategory = item.dataset.category;

    if (category === 'all' || itemCategory === category) {
      item.classList.remove('hidden');
    } else {
      item.classList.add('hidden');
    }
  });

  // Update visible items for lightbox
  updateVisibleGalleryItems();
}

function updateVisibleGalleryItems() {
  visibleGalleryItems = Array.from(document.querySelectorAll('.gallery-item:not(.hidden)'));
}

galleryTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    galleryTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    filterGallery(tab.dataset.tab);
  });
});

// Initialize visible items
updateVisibleGalleryItems();

// ===================================
// Lightbox Gallery
// ===================================
function openLightbox(index) {
  currentImageIndex = index;
  const img = visibleGalleryItems[index].querySelector('img');
  lightboxImage.src = img.src;
  lightboxImage.alt = img.alt;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightboxHandler() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

function showPrevImage() {
  currentImageIndex = (currentImageIndex - 1 + visibleGalleryItems.length) % visibleGalleryItems.length;
  const img = visibleGalleryItems[currentImageIndex].querySelector('img');
  lightboxImage.src = img.src;
  lightboxImage.alt = img.alt;
}

function showNextImage() {
  currentImageIndex = (currentImageIndex + 1) % visibleGalleryItems.length;
  const img = visibleGalleryItems[currentImageIndex].querySelector('img');
  lightboxImage.src = img.src;
  lightboxImage.alt = img.alt;
}

galleryItems.forEach((item, index) => {
  item.addEventListener('click', () => {
    const visibleIndex = visibleGalleryItems.indexOf(item);
    if (visibleIndex !== -1) {
      openLightbox(visibleIndex);
    }
  });
});

lightboxClose.addEventListener('click', closeLightboxHandler);
lightboxPrev.addEventListener('click', showPrevImage);
lightboxNext.addEventListener('click', showNextImage);

// Close lightbox on overlay click
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    closeLightboxHandler();
  }
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('active')) return;

  if (e.key === 'Escape') closeLightboxHandler();
  if (e.key === 'ArrowLeft') showPrevImage();
  if (e.key === 'ArrowRight') showNextImage();
});

// ===================================
// Fade In Animation on Scroll
// ===================================
function handleFadeIn() {
  fadeElements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < window.innerHeight - elementVisible) {
      element.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', handleFadeIn);
window.addEventListener('load', handleFadeIn);

// ===================================
// Calendar Functions
// ===================================
const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];

function renderCalendar() {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Update header
  calendarMonth.textContent = `${monthNames[month]} ${year}`;

  // Clear previous days
  calendarDays.innerHTML = '';

  // Get first day of month and total days
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Add empty cells for days before first day
  for (let i = 0; i < firstDay; i++) {
    const emptyDay = document.createElement('div');
    emptyDay.className = 'calendar-day empty';
    calendarDays.appendChild(emptyDay);
  }

  // Add days
  for (let day = 1; day <= daysInMonth; day++) {
    const dayElement = document.createElement('div');
    dayElement.className = 'calendar-day';
    dayElement.textContent = day;

    const thisDate = new Date(year, month, day);
    thisDate.setHours(0, 0, 0, 0);

    // Check if date is in the past
    if (thisDate < today) {
      dayElement.classList.add('disabled');
    } else {
      // Check if this is today
      if (thisDate.getTime() === today.getTime()) {
        dayElement.classList.add('today');
      }

      // Check if date is selected
      if (selectedCheckin && thisDate.getTime() === selectedCheckin.getTime()) {
        dayElement.classList.add('selected', 'range-start');
      }

      if (selectedCheckout && thisDate.getTime() === selectedCheckout.getTime()) {
        dayElement.classList.add('selected', 'range-end');
      }

      // Check if date is in range
      if (selectedCheckin && selectedCheckout) {
        if (thisDate > selectedCheckin && thisDate < selectedCheckout) {
          dayElement.classList.add('in-range');
        }
      }

      // Add click handler
      dayElement.addEventListener('click', () => handleDateClick(thisDate));
    }

    calendarDays.appendChild(dayElement);
  }

  // Update navigation buttons
  const today2 = new Date();
  const currentMonth = new Date(today2.getFullYear(), today2.getMonth(), 1);
  prevMonthBtn.disabled = currentDate <= currentMonth;
}

function handleDateClick(date) {
  if (!selectedCheckin || (selectedCheckin && selectedCheckout)) {
    // Start new selection
    selectedCheckin = date;
    selectedCheckout = null;
    isSelectingCheckout = true;
  } else if (isSelectingCheckout) {
    if (date <= selectedCheckin) {
      // If clicked date is before or same as checkin, restart selection
      selectedCheckin = date;
      selectedCheckout = null;
    } else {
      // Set checkout
      selectedCheckout = date;
      isSelectingCheckout = false;
    }
  }

  updateDateDisplays();
  renderCalendar();
}

function updateDateDisplays() {
  const options = { month: 'short', day: 'numeric', year: 'numeric' };

  if (selectedCheckin) {
    checkinDisplay.textContent = selectedCheckin.toLocaleDateString('en-US', options);
    checkinInput.value = selectedCheckin.toISOString().split('T')[0];
  } else {
    checkinDisplay.textContent = 'Select date';
    checkinInput.value = '';
  }

  if (selectedCheckout) {
    checkoutDisplay.textContent = selectedCheckout.toLocaleDateString('en-US', options);
    checkoutInput.value = selectedCheckout.toISOString().split('T')[0];
  } else {
    checkoutDisplay.textContent = 'Select date';
    checkoutInput.value = '';
  }

  // Calculate nights and total
  if (selectedCheckin && selectedCheckout) {
    const nights = Math.round((selectedCheckout - selectedCheckin) / (1000 * 60 * 60 * 24));
    const total = nights * CONFIG.pricePerNight;

    nightsCount.textContent = nights;
    nightsDisplay.style.display = 'block';

    // Check minimum nights
    if (nights < CONFIG.minNights) {
      nightsDisplay.classList.add('minimum-warning');
      nightsDisplay.innerHTML = `<span>${nights}</span> night${nights !== 1 ? 's' : ''} selected - <strong>Minimum ${CONFIG.minNights} nights required</strong>`;
      bookingTotal.style.display = 'none';
    } else {
      nightsDisplay.classList.remove('minimum-warning');
      nightsDisplay.innerHTML = `<span>${nights}</span> night${nights !== 1 ? 's' : ''} selected`;
      totalAmount.textContent = `$${total.toLocaleString()} ${CONFIG.currency}`;
      bookingTotal.style.display = 'block';
    }
  } else {
    nightsDisplay.style.display = 'none';
    bookingTotal.style.display = 'none';
  }
}

function goToPrevMonth() {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar();
}

function goToNextMonth() {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar();
}

prevMonthBtn.addEventListener('click', goToPrevMonth);
nextMonthBtn.addEventListener('click', goToNextMonth);

// Initialize calendar
renderCalendar();

// ===================================
// Notification System
// ===================================
function showNotification(message, type = 'success') {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <span>${message}</span>
    <button onclick="this.parentElement.remove()" style="background:none;border:none;color:white;font-size:18px;cursor:pointer;padding:0 0 0 12px;">&times;</button>
  `;

  // Add styles
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    padding: 16px 24px;
    background: ${type === 'success' ? '#10b981' : '#ef4444'};
    color: white;
    border-radius: 12px;
    display: flex;
    align-items: center;
    gap: 12px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.2);
    z-index: 3000;
    animation: slideIn 0.3s ease;
    max-width: 400px;
  `;

  document.body.appendChild(notification);

  // Auto remove after 5 seconds
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease forwards';
    setTimeout(() => notification.remove(), 300);
  }, 5000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
  }
`;
document.head.appendChild(style);

// ===================================
// WhatsApp Booking Integration
// ===================================
function generateWhatsAppMessage(data) {
  const checkinDate = selectedCheckin ? selectedCheckin.toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  }) : 'Not selected';

  const checkoutDate = selectedCheckout ? selectedCheckout.toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  }) : 'Not selected';

  let nights = 0;
  let total = 0;

  if (selectedCheckin && selectedCheckout) {
    nights = Math.round((selectedCheckout - selectedCheckin) / (1000 * 60 * 60 * 24));
    total = nights * CONFIG.pricePerNight;
  }

  const message = `
*New Booking Request - ${CONFIG.propertyName}*

*Guest Information:*
- Name: ${data.name}
- Email: ${data.email}
- Phone: ${data.phone || 'Not provided'}

*Reservation Details:*
- Check-in: ${checkinDate}
- Check-out: ${checkoutDate}
- Nights: ${nights}
- Guests: ${data.guests}
- Pets: ${data.pets === 'yes' ? 'Yes' : 'No'}

*Estimated Total:*
$${total.toLocaleString()} ${CONFIG.currency}
(${nights} nights x $${CONFIG.pricePerNight}/night)

*Special Requests:*
${data.message || 'None'}
`.trim();

  return encodeURIComponent(message);
}

// Booking Form Submission
bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Get form data
  const formData = new FormData(bookingForm);
  const data = Object.fromEntries(formData);

  // Validation
  if (!data.name || !data.email || !data.guests) {
    showNotification('Please fill in all required fields.', 'error');
    return;
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    showNotification('Please enter a valid email address.', 'error');
    return;
  }

  // Validate dates
  if (!selectedCheckin || !selectedCheckout) {
    showNotification('Please select your check-in and check-out dates.', 'error');
    return;
  }

  // Calculate nights
  const nights = Math.round((selectedCheckout - selectedCheckin) / (1000 * 60 * 60 * 24));

  if (nights < CONFIG.minNights) {
    showNotification(`Minimum stay is ${CONFIG.minNights} nights.`, 'error');
    return;
  }

  // Generate WhatsApp message
  const message = generateWhatsAppMessage(data);
  const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${message}`;

  // Open WhatsApp
  window.open(whatsappUrl, '_blank');

  // Show confirmation
  showNotification('Opening WhatsApp to complete your booking request!');
});

// Contact Form Submission
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Get form data
  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData);

  // Basic validation
  if (!data.name || !data.email || !data.message) {
    showNotification('Please fill in all required fields.', 'error');
    return;
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    showNotification('Please enter a valid email address.', 'error');
    return;
  }

  // Generate WhatsApp message for contact
  const message = encodeURIComponent(`
*Contact Message - ${CONFIG.propertyName}*

*From:* ${data.name}
*Email:* ${data.email}
*Subject:* ${data.subject || 'General Inquiry'}

*Message:*
${data.message}
`.trim());

  const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${message}`;

  // Open WhatsApp
  window.open(whatsappUrl, '_blank');

  // Show confirmation and reset form
  showNotification('Opening WhatsApp to send your message!');
  contactForm.reset();
});

// ===================================
// Parallax Effect for Hero
// ===================================
const heroBackground = document.querySelector('.hero-background img');

window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  if (heroBackground && scrolled < window.innerHeight) {
    heroBackground.style.transform = `translateY(${scrolled * 0.4}px)`;
  }
});

// ===================================
// Initialize
// ===================================
document.addEventListener('DOMContentLoaded', () => {
  // Trigger initial fade-in check
  handleFadeIn();

  // Add loaded class to body for any initial animations
  document.body.classList.add('loaded');

  console.log('Villa Silvestre website initialized successfully');
});
