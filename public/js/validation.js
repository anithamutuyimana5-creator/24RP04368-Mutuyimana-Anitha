document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('employeeForm');
  if (!form) return;
  form.addEventListener('submit', event => {
    if (!form.checkValidity()) {
      event.preventDefault();
      form.reportValidity();
      return;
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dob = new Date(form.elements.Dateofbirth.value + 'T00:00:00');
    const hire = new Date(form.elements.hiredDate.value + 'T00:00:00');
    const salary = Number(form.elements.Salary.value);

    if (Number.isNaN(dob.getTime()) || dob >= today) {
      event.preventDefault(); alert('Date of birth must be a valid date in the past.'); return;
    }
    if (Number.isNaN(hire.getTime()) || hire > today) {
      event.preventDefault(); alert('Hire date must be valid and cannot be in the future.'); return;
    }
    if (!Number.isFinite(salary) || salary <= 0) {
      event.preventDefault(); alert('Salary must be a positive amount.');
    }
  });
});
