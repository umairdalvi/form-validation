document.addEventListener('DOMContentLoaded', () => {
  const nameElement = document.getElementById('name');
  const emailElement = document.getElementById('email');
  const passElement = document.getElementById('pass');
  const cpassElement = document.getElementById('cpass');
  const courseElement = document.getElementById('course');
  const form = document.getElementById('regForm');

  const nameValidationElement = document.getElementById('name-validation');
  const emailValidationElement = document.getElementById('email-validation');
  const passValidationElement = document.getElementById('pass-validation');
  const cpassValidationElement = document.getElementById('cpass-validation');
  const courseValidationElement = document.getElementById('course-validation');

  const nameRegex = /^\s*[A-Za-z][A-Za-z\s'-]*$/;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])\S{8,}$/;

  let validName = false;
  let validEmail = false;
  let validPass = false;
  let validCpass = false;

  const setError = (el, msgEl, msg) => {
    msgEl.textContent = msg;
    msgEl.classList.add('error');
    el.classList.add('error-field');
  };

  const clearError = (el, msgEl) => {
    msgEl.textContent = '';
    msgEl.classList.remove('error');
    el.classList.remove('error-field');
  };

  nameElement.addEventListener('input', () => {
    const value = nameElement.value.trim();
    if (!nameRegex.test(value)) {
      setError(nameElement, nameValidationElement, 'Please enter a valid name');
      validName = false;
    } else {
      clearError(nameElement, nameValidationElement);
      validName = true;
    }
  });

  emailElement.addEventListener('input', () => {
    const value = emailElement.value.trim();
    if (!emailRegex.test(value)) {
      setError(emailElement, emailValidationElement, 'Please enter a valid email');
      validEmail = false;
    } else {
      clearError(emailElement, emailValidationElement);
      validEmail = true;
    }
  });

  passElement.addEventListener('input', () => {
    const value = passElement.value.trim();
    if (!passRegex.test(value)) {
      setError(
        passElement,
        passValidationElement,
        'Password must be at least 8 characters and contain at least 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character'
      );
      validPass = false;
    } else {
      clearError(passElement, passValidationElement);
      validPass = true;
    }
    validatePasswordMatch();
  });

  const validatePasswordMatch = () => {
    const pass = passElement.value.trim();
    const cpass = cpassElement.value.trim();
    if (cpass && cpass !== pass) {
      setError(cpassElement, cpassValidationElement, 'Passwords do not match');
      validCpass = false;
    } else if (cpass) {
      clearError(cpassElement, cpassValidationElement);
      validCpass = true;
    }
  };

  cpassElement.addEventListener('input', validatePasswordMatch);

  courseElement.addEventListener('change', () => {
    if (courseElement.value !== 'default') {
      clearError(courseElement, courseValidationElement);
    }
  });

  document.getElementById('submitBtn').addEventListener('click', e => {
    e.preventDefault();

    const isFilled = (el, msg, msgEl) => {
      if (el.value.trim() === '') {
        setError(el, msgEl, msg);
        return false;
      }
      return true;
    };

    const nameFilled = isFilled(nameElement, 'Name is required', nameValidationElement);
    const emailFilled = isFilled(emailElement, 'Email is required', emailValidationElement);
    const passFilled = isFilled(passElement, 'Password is required', passValidationElement);
    const cpassFilled = isFilled(cpassElement, 'Confirm password is required', cpassValidationElement);
    const courseFilled =
      courseElement.value !== 'default' ?
        true
      : (setError(courseElement, courseValidationElement, 'Please select a course'), false);

    if (
      validName
      && validEmail
      && validPass
      && validCpass
      && nameFilled
      && emailFilled
      && passFilled
      && cpassFilled
      && courseFilled
    ) {
      form.submit();
    }
  });
});
