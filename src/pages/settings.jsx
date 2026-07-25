import { useState } from 'react';

const initialValues = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  notifications: true,
};

function SettingsPage() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validateField = (name, value, nextValues) => {
    const trimmed = value.trim();

    switch (name) {
      case 'fullName':
        if (!trimmed) return 'Full name is required.';
        if (trimmed.length < 2) return 'Full name must be at least 2 characters.';
        return '';
      case 'email':
        if (!trimmed) return 'Email is required.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
          return 'Please enter a valid email address.';
        }
        return '';
      case 'password':
        if (!trimmed) return 'Password is required.';
        if (trimmed.length < 8) return 'Password must be at least 8 characters.';
        if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(trimmed)) {
          return 'Use uppercase, lowercase, and a number.';
        }
        return '';
      case 'confirmPassword':
        if (!trimmed) return 'Please confirm your password.';
        if (trimmed !== nextValues.password) return 'Passwords do not match.';
        return '';
      default:
        return '';
    }
  };

  const validateForm = (nextValues) => {
    const nextErrors = {};

    Object.entries(nextValues).forEach(([name, value]) => {
      if (name === 'notifications') return;
      const error = validateField(name, value, nextValues);
      if (error) nextErrors[name] = error;
    });

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    const nextValue = type === 'checkbox' ? checked : value;
    const nextValues = { ...values, [name]: nextValue };
    setValues(nextValues);
    setSubmitted(false);

    if (errors[name]) {
      const fieldError = validateField(name, nextValue, nextValues);
      setErrors((current) => ({ ...current, [name]: fieldError }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    const fieldError = validateField(name, value, nextValues);
    setErrors((current) => ({ ...current, [name]: fieldError }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <main className="app-shell">
      <section className="card settings-card">
        <div className="card-header">
          <p className="eyebrow">Account Settings</p>
          <h1>Manage your profile</h1>
          <p>Update your information and keep your account secure.</p>
        </div>

        <form className="settings-form" onSubmit={handleSubmit} noValidate>
          <label className="field">
            <span>Full name</span>
            <input
              type="text"
              name="fullName"
              value={values.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Ada Lovelace"
            />
            {errors.fullName && <small className="error">{errors.fullName}</small>}
          </label>

          <label className="field">
            <span>Email address</span>
            <input
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="ada@example.com"
            />
            {errors.email && <small className="error">{errors.email}</small>}
          </label>

          <label className="field">
            <span>Password</span>
            <input
              type="password"
              name="password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="••••••••"
            />
            {errors.password && <small className="error">{errors.password}</small>}
          </label>

          <label className="field">
            <span>Confirm password</span>
            <input
              type="password"
              name="confirmPassword"
              value={values.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="••••••••"
            />
            {errors.confirmPassword && <small className="error">{errors.confirmPassword}</small>}
          </label>

          <label className="toggle-row">
            <span>Enable email notifications</span>
            <input
              type="checkbox"
              name="notifications"
              checked={values.notifications}
              onChange={handleChange}
            />
          </label>

          <button className="primary-link" type="submit">
            Save changes
          </button>

          {submitted && <p className="success">Settings saved successfully.</p>}
        </form>
      </section>
    </main>
  );
}

export default SettingsPage;
