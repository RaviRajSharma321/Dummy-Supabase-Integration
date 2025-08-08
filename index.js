import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';


const supabaseUrl = 'https://gyyvcbbaiysnxhgwtjno.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd5eXZjYmJhaXlzbnhoZ3d0am5vIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ1Nzc3MzEsImV4cCI6MjA3MDE1MzczMX0.NpCm2-i0rhnZUQyyz-qq2vEUlZZ1UL5hkZWPA67NPQ4';
const supabaseClient = createClient(supabaseUrl, supabaseKey);

// document.getElementById('employeeForm').addEventListener('submit', function (e) {
//     e.preventDefault();

//     // Basic form validation
//     const requiredFields = this.querySelectorAll('[required]');
//     let isValid = true;

//     requiredFields.forEach(field => {
//         if (!field.value.trim()) {
//             field.style.borderColor = '#e74c3c';
//             isValid = false;
//         } else {
//             field.style.borderColor = '#e1e5e9';
//         }
//     });

//     if (isValid) {
//         alert('Employee details submitted successfully!');

//         const formData = new FormData(this);
//         for (let [key, value] of formData.entries()) {
//             console.log(`${key}: ${value}`);
//         }
//     } else {
//         alert('Please fill in all required fields.');
//     }

// });


document.getElementById('employeeForm').addEventListener('submit', async function (e) {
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

  if (!isValid) {
    alert('Please fill in all required fields.');
    return;
  }

  // Collect form data
  const formData = new FormData(this);
  const data = Object.fromEntries(formData.entries());

  // Convert checkbox values to booleans
  data.terms = data.terms === 'on';
  data.newsletter = data.newsletter === 'on';

  // Prepare data for Supabase
  const employeeData = {
    first_name: data.firstName,
    last_name: data.lastName,
    employee_id: data.employeeId,
    email: data.email,
    phone: data.phone,
    date_of_birth: data.dateOfBirth || null,
    department: data.department,
    position: data.position,
    salary: data.salary ? parseFloat(data.salary) : null,
    start_date: data.startDate,
    manager: data.manager,
    employee_type: data.employeeType,
    address: data.address,
    notes: data.notes,
    terms: data.terms,
    newsletter: data.newsletter
  };

  try {
    // Insert into Supabase
    const { data: insertedData, error } = await supabaseClient
      .from('employee_details')
      .insert([employeeData])
      .select(); // fetch the inserted row

    if (error) {
      console.error('Insert Error:', error.message);
      alert('Error saving employee data.');
      return;
    }

    alert('Employee details submitted successfully!');
    console.log('Inserted Data:', insertedData[0]); // ✅ Console log the inserted record

    this.reset(); // clear the form
  } catch (err) {
    console.error('Unexpected Error:', err.message);
    alert('Unexpected error occurred.');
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