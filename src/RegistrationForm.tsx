import React, { useState, type ChangeEvent } from 'react';

type FormData = {
  username: string;
  email: string;
  password: string;
  passwordConfirmation: string;
};

// Errors
type FormErrors = Partial<Record<keyof FormData, string>>;

const RegistrationForm: React.FC = () => {

  const [formData, setFormData] = useState<FormData>({
    username: '',
    email: '',
    password: '',
    passwordConfirmation: '',
  });

  // Start off with no errors, empty object.
  const [errors, setErrors] = useState<FormErrors>({});

  // Track which fields have been touched, using a similar partial record type with boolean values.
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({});

  // form submission states
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  // Message after submit (success/error)
  const [submitMessage, setSubmitMessage] = useState('');

  // Handle every input change
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Validate only if already touched
    if (touched[name as keyof FormData]) {
      validateField(name as keyof FormData, value);
    }
  };

  // Validate one field and update errors state
  const validateField = (name: keyof FormData, value: string) => {
    let error = '';

    switch (name) {
      case 'username':
        if (!value.trim()) error = 'Username is required';
        else if (value.length < 3) error = 'Username must be at least 3 characters';
        break;
      case 'email':
        if (!value) error = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(value)) error = 'Email is invalid';
        break;
      case 'password':
        if (!value) error = 'Password is required';
        else if (value.length < 8) error = 'Password must be at least 8 characters';
        break;
      case 'passwordConfirmation':
        if (!value) error = 'Password confirmation is required';
        else if (value !== formData.password) error = 'Passwords do not match';
        break;
    }

    setErrors((prev) => ({ ...prev, [name]: error }));
    return error;
  };

  // Full form validation on submit
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    (Object.keys(formData) as Array<keyof FormData>).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) {
        newErrors[key] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  // When focus leaves a field, flag as touched + validate
  const handleBlur = (e: ChangeEvent<HTMLInputElement>) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    validateField(name as keyof FormData, formData[name as keyof FormData]);
  };

  // Form submission handler
  const handleSubmit: React.FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();

    // Mark everything touched so errors show on untouched fields
    setTouched({
      username: true,
      email: true,
      password: true,
      passwordConfirmation: true,
    });

    if (!validateForm()) return; // stop if invalid

    setStatus('loading');
    setSubmitMessage('');

    try {
      const response = await fetch('http://localhost:8080/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          password: formData.password,
          passwordConfirmation: formData.passwordConfirmation,
        }),
      });

      const data = (await response.json()) as { message?: string };
      const message = data.message ?? (response.ok ? 'Signup successful' : 'Signup failed');

      if (!response.ok) {
        setStatus('error');
        setSubmitMessage(message);
        return;
      }

      setStatus('success');
      setSubmitMessage(message);

      // Reset form
      setFormData({ username: '', email: '', password: '', passwordConfirmation: '' });
      setErrors({});
      setTouched({});
    } catch {
      setStatus('error');
      setSubmitMessage('Could not connect to the signup service.');
    }
  };

  // JSX 
  return (
    <div className="max-w-sm mx-auto mt-12 p-6 bg-black rounded-lg">
      <h2 className="text-2xl mb-4">Sign Up</h2>

      {status === 'success' && <p className="text-green-500 mb-3">{submitMessage}</p>}
      {status === 'error' && <p className="text-red-500 mb-3">{submitMessage}</p>}

      {/* noValidate = disable browser default validation — we handle it */}
      <form onSubmit={handleSubmit} noValidate>


        {/* Username field */}
        <div className="mb-4">
          <label htmlFor="username">
            Username <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input
            id="username"
            name="username"
            type="text"
            required
            value={formData.username}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={!!errors.username}
            aria-describedby={errors.username ? 'username-error' : undefined}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          {touched.username && errors.username && (
            <div id="username-error" className="block text-red-500 mt-1">
              {errors.username}
            </div>
          )}
        </div>

        {/* Email field — same pattern */}
        <div className="mb-4">
          <label htmlFor="email">
            Email <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={!!errors.email}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          {touched.email && errors.email && (
            <div className="block text-red-500 mt-1">{errors.email}</div>
          )}
        </div>

        {/* Password */}
        <div className="mb-4">
          <label htmlFor="password">
            Password <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            value={formData.password}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={!!errors.password}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          {touched.password && errors.password && (
            <div className="block text-red-500 mt-1">{errors.password}</div>
          )}
        </div>

        {/* Confirm Password */}
        <div className="mb-6">
          <label htmlFor="passwordConfirmation">
            Confirm Password <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input
            id="passwordConfirmation"
            name="passwordConfirmation"
            type="password"
            required
            value={formData.passwordConfirmation}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={!!errors.passwordConfirmation}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          {touched.passwordConfirmation && errors.passwordConfirmation && (
            <div className="block text-red-500 mt-1">{errors.passwordConfirmation}</div>
          )}
        </div>

        <button
          type="submit"
          disabled={status === 'loading'}
          className={`w-full py-3 text-white border-0 rounded ${status === 'loading' ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 cursor-pointer'
            }`}
        >
          {status === 'loading' ? 'Creating account...' : 'Sign Up'}
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;