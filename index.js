
document.getElementById('employeeForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // Basic form validation
    const requiredFields = this.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.style.borderColor = '#e74c3c';
            isValid = false;
        } else {
            field.style.borderColor = '#e1e5e9';
        }
    });

    if (isValid) {
        alert('Employee details submitted successfully!');
        // // Here you would typically send the data to a server
        // console.log('Form data:', new FormData(this));

        const formData = new FormData(this);
        for (let [key, value] of formData.entries()) {
            console.log(`${key}: ${value}`);
        }
    } else {
        alert('Please fill in all required fields.');
    }
});

// Add smooth animations to form fields
const inputs = document.querySelectorAll('input, select, textarea');
inputs.forEach(input => {
    input.addEventListener('focus', function () {
        this.parentElement.style.transform = 'scale(1.02)';
    });

    input.addEventListener('blur', function () {
        this.parentElement.style.transform = 'scale(1)';
    });
});