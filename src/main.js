import './main.css';
import '@fontsource/heebo/300.css';
import '@fontsource/heebo/400.css';
import '@fontsource/heebo/500.css';
import '@fontsource/heebo/700.css';
import '@fontsource/heebo/800.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Initialize AOS animations
AOS.init({
    once: true,
    offset: 50,
});

// Form Submission Handler
document.addEventListener('DOMContentLoaded', () => {
    const leadForm = document.getElementById('leadForm');
    if (leadForm) {
        leadForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Hide form, show success message
            this.style.display = 'none';
            document.getElementById('successMessage').classList.remove('hidden');
        });
    }
});
