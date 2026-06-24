// ==========================================
// 1. DYNAMIC COPYRIGHT YEAR FOR FOOTER
// ==========================================
document.addEventListener("DOMContentLoaded", function() {
    const yearSpan = document.getElementById("current-year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});

// ==========================================
// 2. MOBILE HAMBURGER MENU TOGGLE
// ==========================================
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.classList.toggle('active');
    }
}

// ==========================================
// 3. CONTACT FORM VALIDATION & SUCCESS ALERT
// ==========================================
document.addEventListener("DOMContentLoaded", function() {
    const contactForm = document.querySelector('.form-card form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            // Form ko automatic reload hone se rokne ke liye
            event.preventDefault(); 
            
            // Inputs ki values nikalna
            const nameInput = contactForm.querySelector('input[type="text"]');
            const emailInput = contactForm.querySelector('input[type="email"]');
            const messageInput = contactForm.querySelector('textarea');
            
            // Simple validation check
            if (nameInput.value.trim() === "" || emailInput.value.trim() === "" || messageInput.value.trim() === "") {
                alert("Please fill out all fields before sending your message.");
                return;
            }
            
            // Success Message Popup
            alert("Thank you, " + nameInput.value + "! Your message has been sent successfully. We will get back to you soon.");
            
            // Form ko clear/reset karna submit ke baad
            contactForm.reset();
        });
    }
});