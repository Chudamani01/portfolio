// document.addEventListener('DOMContentLoaded', () => {
//     // Smooth scrolling navigation
//     document.querySelectorAll('a[href^="#"]').forEach(anchor => {
//         anchor.addEventListener('click', function(e) {
//             e.preventDefault();
            
//             const targetId = this.getAttribute('href');
//             const targetSection = document.querySelector(targetId);
            
//             if (targetSection) {
//                 targetSection.scrollIntoView({
//                     behavior: 'smooth',
//                     block: 'start'
//                 });
//             }
//         });
//     });

//     // Popup handling
//     const popup = document.getElementById('popup');
//     const closeBtn = document.getElementById('close-btn');

//     // Show popup on load
//     setTimeout(() => {
//         popup.style.display = 'flex';
//     }, 1000);

//     // Close popup handlers
//     closeBtn.addEventListener('click', () => {
//         popup.style.display = 'none';
//     });

//     popup.addEventListener('click', (e) => {
//         if (e.target === popup) {
//             popup.style.display = 'none';
//         }
//     });

//     // Project card hover effects
//     const projectCards = document.querySelectorAll('.project-card');
    
//     projectCards.forEach(card => {
//         card.addEventListener('mouseenter', () => {
//             card.style.transform = 'translateY(-5px)';
//             card.style.boxShadow = '0 8px 25px rgba(0,0,0,0.2)';
//         });
        
//         card.addEventListener('mouseleave', () => {
//             card.style.transform = 'translateY(0)';
//             card.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
//         });
//     });

//     // Contact form submission
//     const contactForm = document.getElementById('contact-form');
    
//     contactForm.addEventListener('submit', async (e) => {
//         e.preventDefault();
        
//         const formData = new FormData(contactForm);
//         const data = Object.fromEntries(formData.entries());
        
//         try {
//             // Replace with your actual backend endpoint
//             const response = await fetch('/api/contact', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json'
//                 },
//                 body: JSON.stringify(data)
//             });
            
//             if (!response.ok) throw new Error('Failed to send message');
            
//             alert('Message sent successfully!');
//             contactForm.reset();
//         } catch (error) {
//             console.error('Error:', error);
//             alert('Failed to send message. Please try again later.');
//         }
//     });

//     // Lazy loading images
//     const images = document.querySelectorAll('img[loading="lazy"]');
    
//     if ('IntersectionObserver' in window) {
//         const imageObserver = new IntersectionObserver((entries, observer) => {
//             entries.forEach(entry => {
//                 if (entry.isIntersecting) {
//                     const img = entry.target;
//                     img.src = img.dataset.src;
//                     observer.unobserve(img);
//                 }
//             });
//         }, {
//             rootMargin: '50px'
//         });
        
//         images.forEach(img => imageObserver.observe(img));
//     }
// });