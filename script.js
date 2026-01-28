let currentStep = 1; // Start from the first page
const totalSteps = 5; // Total steps including the legal page

const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const formSteps = document.querySelectorAll('.form-step'); // Form steps (1–5)
const progressSteps = document.querySelectorAll('.step'); // Progress bar steps
const form = document.getElementById('registration-form');

// Ensure the Legal page is always the last step
const showStep = (step) => {
    // Show the current form step content
    formSteps.forEach((stepContent, index) => {
        // Adjust the active class based on the step
        const isLegalPage = index === formSteps.length - 1; // Last page
        const isActive = step === totalSteps ? isLegalPage : index === step - 1;

        stepContent.classList.toggle('active', isActive);
    });

    // Update the progress bar steps
    progressSteps.forEach((progressStep, index) => {
        if (index < step - 1) {
            progressStep.classList.add('completed'); // Mark steps as completed
        } else {
            progressStep.classList.remove('completed'); // Reset steps
        }
    });

    // Update button states and labels
    prevBtn.disabled = step === 1; // Disable Previous button on the first step
    nextBtn.textContent = step === totalSteps ? 'Submit' : 'Next Step >'; // Change Next to Submit on the last step
    nextBtn.style.display = 'inline-block'; // Ensure Next/Submit button is visible
};

// Move to the next step
const nextStep = () => {
    if (currentStep < totalSteps) {
        currentStep++;
        showStep(currentStep);
    } else {
        // Submit the form when on the last step
        form.submit();
    }
};

// Move to the previous step
const prevStep = () => {
    if (currentStep > 1) {
        currentStep--;
        showStep(currentStep);
    }
};

// Show a confirmation message after submission
form.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent default form submission

    alert('Thank you for submitting your registration form!'); // Confirmation message

    form.reset(); // Reset the form
    currentStep = 1; // Reset to the first step
    showStep(currentStep);
});

// Event listeners for navigation buttons
prevBtn.addEventListener('click', prevStep);
nextBtn.addEventListener('click', nextStep);

// Initially show the first step
showStep(currentStep);
 // Toggle payment method details visibility based on the selected method
 const paymentMethodRadios = document.querySelectorAll('input[name="payment-method"]');
 paymentMethodRadios.forEach(radio => {
     radio.addEventListener('change', function () {
         document.getElementById('bank-transfer-details').style.display = this.value === 'Bank Transfer' ? 'block' : 'none';
         document.getElementById('credit-card-details').style.display = this.value === 'Credit Card' ? 'block' : 'none';
         document.getElementById('other-details').style.display = this.value === 'Other' ? 'block' : 'none';
     });
 });
