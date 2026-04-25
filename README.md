# Form Validation Project

## Description

A client-side registration form with real-time validation using **HTML**, **CSS**, **Bootstrap**, and **Vanilla JavaScript**.  
The project focuses on validating user input dynamically, providing instant feedback, and preventing form submission until all fields meet validation rules.

---

## Features

- Real-time input validation
- Regex-based validation logic
- Error highlighting for invalid fields
- Password strength validation
- Confirm password matching
- Required field checks
- Course selection validation
- Prevents submission on invalid data
- Clean UI using Bootstrap styling

---

## Working

### 1. Input Monitoring

JavaScript listens for user interaction using:

- `input` events for text fields
- `change` event for dropdown selection
- `click` event for form submission

Each field is validated immediately when the user types.

---

### 2. Validation Rules

- **Name**
  - Allows alphabetic characters, spaces, apostrophes, and hyphens
  - Cannot be empty

- **Email**
  - Must match a standard email pattern

- **Password**
  - Minimum 8 characters
  - At least:
    - 1 uppercase letter
    - 1 lowercase letter
    - 1 number
    - 1 special character

- **Confirm Password**
  - Must match the password field

- **Course**
  - User must select an option other than the default value

---

### 3. Error Handling

Reusable helper functions manage validation feedback:

- `setError()`  
  Displays error message and highlights the input field.

- `clearError()`  
  Removes error message and resets styling.

---

### 4. Form Submission Flow

1. User clicks **Submit**.
2. Empty field checks run first.
3. Validation flags are verified.
4. Form submits only if **all validations pass**.
5. Submission is blocked otherwise.

---

This project demonstrates practical front-end validation logic and structured DOM interaction without external JavaScript libraries.
