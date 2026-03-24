document.addEventListener('DOMContentLoaded', function() {
    const navItems = document.querySelectorAll('.nav-item');
    const navHub = document.querySelector('.nav-hub');

    // Add click event listeners to nav items
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Add ripple and spin animations
            this.classList.add('clicked', 'spin', 'glow');
            
            // Add pulse animation to hub
            navHub.classList.add('pulse');
            
            // Remove animation classes after animation completes
            setTimeout(() => {
                this.classList.remove('clicked', 'spin', 'glow');
                navHub.classList.remove('pulse');
            }, 600);
            
            // Log the clicked link (optional)
            console.log('Navigated to:', this.href);
            
            // Uncomment below to actually navigate
            // window.location.href = this.href;
        });

        // Add class when hovering
        item.addEventListener('mouseenter', function() {
            // Optional: add additional hover effects
            this.style.zIndex = 20;
        });

        item.addEventListener('mouseleave', function() {
            this.style.zIndex = 'auto';
        });
    });

    // Hub click event
    navHub.addEventListener('click', function() {
        this.classList.add('pulse');
        
        // Animate all nav items
        navItems.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('glow');
                setTimeout(() => {
                    item.classList.remove('glow');
                }, 600);
            }, index * 80);
        });
        
        setTimeout(() => {
            this.classList.remove('pulse');
        }, 800);
    });

    // Keyboard navigation (optional)
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            console.log('Navigation menu - Escape key pressed');
        }
    });
});
