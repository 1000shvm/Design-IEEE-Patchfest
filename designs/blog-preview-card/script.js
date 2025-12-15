document.addEventListener('DOMContentLoaded', () => {
    const steps = document.querySelectorAll('.form-step');
    const indicators = document.querySelectorAll('.step-indicator');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    const form = document.getElementById('registrationForm');
    const summaryContainer = document.getElementById('summaryContainer');

    let currentStep = 0;

    function updateUI() {
        // 1. Toggle Step Visibility
        steps.forEach((step, index) => {
            if (index === currentStep) {
                step.classList.add('active');
                // Accessibility: Focus on the header of the new step
                const header = step.querySelector('h2');
                if (header) header.focus();
            } else {
                step.classList.remove('active');
            }
        });

        // 2. Update Progress Indicators
        indicators.forEach((indicator, index) => {
            indicator.classList.remove('active', 'completed');
            if (index === currentStep) {
                indicator.classList.add('active');
            } else if (index < currentStep) {
                indicator.classList.add('completed');
            }
        });

        // 3. Update Buttons
        prevBtn.disabled = currentStep === 0;
        
        if (currentStep === steps.length - 1) {
            nextBtn.textContent = 'Submit';
            renderSummary();
        } else {
            nextBtn.textContent = 'Next';
        }
    }

    function validateStep(stepIndex) {
        const currentStepEl = steps[stepIndex];
        const inputs = currentStepEl.querySelectorAll('input, select');
        let isValid = true;

        inputs.forEach(input => {
            if (!input.checkValidity()) {
                isValid = false;
                showError(input);
            } else {
                clearError(input);
            }
        });

        return isValid;
    }

    function showError(input) {
        input.classList.add('error');
    }

    function clearError(input) {
        input.classList.remove('error');
    }

    function renderSummary() {
        const formData = new FormData(form);
        let html = '';
        for (let [key, value] of formData.entries()) {
            // Format camelCase keys to Title Case (e.g., tShirtSize -> T Shirt Size)
            const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
            html += `
                <div class="summary-item">
                    <span class="summary-label">${label}</span>
                    <span>${value}</span>
                </div>
            `;
        }
        summaryContainer.innerHTML = html;
    }

    nextBtn.addEventListener('click', () => {
        if (currentStep < steps.length - 1) {
            if (validateStep(currentStep)) {
                currentStep++;
                updateUI();
            }
        } else {
            // Final Submission
            alert('Registration Submitted Successfully!');
            form.reset();
            currentStep = 0;
            updateUI();
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentStep > 0) {
            currentStep--;
            updateUI();
        }
    });

    // Real-time validation cleanup
    form.addEventListener('input', (e) => {
        if (e.target.classList.contains('error')) {
            if (e.target.checkValidity()) {
                clearError(e.target);
            }
        }
    });

    // Initialize
    updateUI();
});