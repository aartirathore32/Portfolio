document.addEventListener('DOMContentLoaded', function() {
    
    // Animación de aparición de secciones al hacer scroll
    const sections = document.querySelectorAll('section');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1 // La sección aparece cuando el 10% es visible
    });

    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Configuración del formulario de contacto
    const contactForm = document.querySelector('.contact-form');
    
    contactForm.addEventListener('submit', function(e) {
        const submitButton = contactForm.querySelector('button');
        submitButton.textContent = 'Enviando...';
    });

});