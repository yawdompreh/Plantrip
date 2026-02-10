// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.innerHTML = navLinks.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Testimonial Carousel
const testimonialsContainer = document.querySelector('.testimonials-container');
let isDragging = false;
let startX;
let scrollLeft;

testimonialsContainer.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.pageX - testimonialsContainer.offsetLeft;
    scrollLeft = testimonialsContainer.scrollLeft;
    testimonialsContainer.style.cursor = 'grabbing';
});

testimonialsContainer.addEventListener('mouseleave', () => {
    isDragging = false;
    testimonialsContainer.style.cursor = 'grab';
});

testimonialsContainer.addEventListener('mouseup', () => {
    isDragging = false;
    testimonialsContainer.style.cursor = 'grab';
});

testimonialsContainer.addEventListener('mousemove', (e) => {
    if(!isDragging) return;
    e.preventDefault();
    const x = e.pageX - testimonialsContainer.offsetLeft;
    const walk = (x - startX) * 2;
    testimonialsContainer.scrollLeft = scrollLeft - walk;
});

// Touch events for mobile
testimonialsContainer.addEventListener('touchstart', (e) => {
    startX = e.touches[0].pageX - testimonialsContainer.offsetLeft;
    scrollLeft = testimonialsContainer.scrollLeft;
});

testimonialsContainer.addEventListener('touchmove', (e) => {
    e.preventDefault();
    const x = e.touches[0].pageX - testimonialsContainer.offsetLeft;
    const walk = (x - startX) * 2;
    testimonialsContainer.scrollLeft = scrollLeft - walk;
});

// Booking Form Submission
const bookingForm = document.getElementById('bookingForm');

bookingForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        date: document.getElementById('date').value,
        time: document.getElementById('time').value,
        location: document.getElementById('location').value
    };
    
    // Here you would typically send the data to a server
    // For this example, we'll just show a success message
    alert(`Thank you for your booking request, ${formData.name}! We will contact you shortly to confirm your driver for ${formData.date} at ${formData.time}.`);
    
    // Reset form
    bookingForm.reset();
    
    // Log data to console (for demonstration)
    console.log('Booking submitted:', formData);
});

// Set minimum date for booking to today
const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.min = today;

// Sticky Navigation on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if(window.scrollY > 100) {
        navbar.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});

// Initialize with cursor style
testimonialsContainer.style.cursor = 'grab';