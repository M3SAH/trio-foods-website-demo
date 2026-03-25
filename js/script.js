document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal Logic
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Simple "Add to Cart" Feedback
    document.querySelectorAll('.order-btn-small').forEach(btn => {
        btn.addEventListener('click', () => {
            btn.textContent = 'Added ✓';
            btn.style.borderColor = '#25D366';
            btn.style.color = '#25D366';
            setTimeout(() => {
                btn.textContent = 'Add +';
                btn.style.borderColor = '#FFD700';
                btn.style.color = '#FFD700';
            }, 2000);
        });
    });
});