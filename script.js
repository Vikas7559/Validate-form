  // Get form elements
        const form = document.getElementById('contactForm');
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');
        const submitBtn = document.querySelector('.submit-btn');
        const successMessage = document.getElementById('successMessage');

        // Error message elements
        const nameError = document.getElementById('nameError');
        const emailError = document.getElementById('emailError');
        const messageError = document.getElementById('messageError');

        // Email validation regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Validation functions
        function validateName() {
            const name = nameInput.value.trim();
            
            if (name === '') {
                showError(nameInput, nameError, 'Name is required.');
                return false;
            }
            
            showSuccess(nameInput, nameError);
            return true;
        }

        function validateEmail() {
            const email = emailInput.value.trim();
            
            if (email === '') {
                showError(emailInput, emailError, 'Email is required.');
                return false;
            }
            
            if (!emailRegex.test(email)) {
                showError(emailInput, emailError, 'Please enter a valid email address.');
                return false;
            }
            
            showSuccess(emailInput, emailError);
            return true;
        }

        function validateMessage() {
            const message = messageInput.value.trim();
            
            if (message === '') {
                showError(messageInput, messageError, 'Message is required.');
                return false;
            }
            
            if (message.length < 10) {
                showError(messageInput, messageError, 'Message must be at least 10 characters long.');
                return false;
            }
            
            showSuccess(messageInput, messageError);
            return true;
        }

        // Helper functions for showing errors and success states
        function showError(input, errorElement, message) {
            input.classList.add('input-error');
            input.classList.remove('input-success');
            errorElement.textContent = message;
            errorElement.classList.add('show');
        }

        function showSuccess(input, errorElement) {
            input.classList.remove('input-error');
            input.classList.add('input-success');
            errorElement.classList.remove('show');
        }

        function hideSuccess() {
            successMessage.classList.remove('show');
        }

        // Real-time validation on input
        nameInput.addEventListener('blur', validateName);
        emailInput.addEventListener('blur', validateEmail);
        messageInput.addEventListener('blur', validateMessage);

        // Clear success message when user starts typing again
        [nameInput, emailInput, messageInput].forEach(input => {
            input.addEventListener('input', hideSuccess);
        });

        // Form submission handler
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Hide success message
            hideSuccess();
            
            // Validate all fields
            const isNameValid = validateName();
            const isEmailValid = validateEmail();
            const isMessageValid = validateMessage();
            
            // Check if all validations pass
            if (isNameValid && isEmailValid && isMessageValid) {
                // Save data into localStorage
                const formData = {
                    name: nameInput.value.trim(),
                    email: emailInput.value.trim(),
                    message: messageInput.value.trim()
                };
                localStorage.setItem("contactFormData", JSON.stringify(formData));

                // Simulate form submission
                submitBtn.disabled = true;
                submitBtn.textContent = 'Sending...';

                setTimeout(() => {
                    form.reset();

                    [nameInput, emailInput, messageInput].forEach(input => {
                        input.classList.remove('input-success');
                    });

                    successMessage.classList.add('show');

                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Send Message';

                    successMessage.scrollIntoView({ behavior: 'smooth' });
                }, 1500);
            }
        });

        window.addEventListener("DOMContentLoaded", () => {
            const savedData = localStorage.getItem("contactFormData");
            if (savedData) {
                const { name, email, message } = JSON.parse(savedData);
                nameInput.value = name || "";
                emailInput.value = email || "";
                messageInput.value = message || "";
            }
        });

        // Test edge cases with console logging for debugging
        console.log('Contact form initialized. Test cases:');
        console.log('1. Empty inputs - should show error messages');
        console.log('2. Invalid email formats - should show email validation error');
        console.log('3. Short messages (< 10 chars) - should show message length error');
        console.log('4. Special characters in all fields - should be accepted if other validations pass');