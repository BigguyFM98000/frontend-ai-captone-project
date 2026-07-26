import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z
  .object({
    fullName: z.string().trim().min(1, 'Full name is required.'),
    email: z.string().trim().min(1, 'Email is required.').email('Please enter a valid email address.'),
    password: z.string().min(1, 'Password is required.'),
    confirmPassword: z.string().min(1, 'Please confirm your password.'),
  })
  .superRefine(({ password, confirmPassword }, ctx) => {
    if (password && confirmPassword && password !== confirmPassword) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Passwords do not match.',
        path: ['confirmPassword'],
      });
    }

    if (password && password.length < 8) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Password must be at least 8 characters.',
        path: ['password'],
      });
    }

    if (password && !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Use uppercase, lowercase, and a number.',
        path: ['password'],
      });
    }
  });

function SpecificPromptPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = () => {
    // Submission is handled through react-hook-form state.
  };

  return (
    <main className="app-shell">
      <section className="card settings-card">
        <div className="card-header">
          <p className="eyebrow">Account Settings</p>
          <h1>Specific prompt settings</h1>
          <p>Manage your profile with validation powered by react-hook-form and zod.</p>
        </div>

        <form className="settings-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <label className="field" htmlFor="fullName">
            <span>Full name</span>
            <input id="fullName" type="text" placeholder="Ada Lovelace" {...register('fullName')} />
            {errors.fullName && <small className="error">{errors.fullName.message}</small>}
          </label>

          <label className="field" htmlFor="email">
            <span>Email</span>
            <input id="email" type="email" placeholder="ada@example.com" {...register('email')} />
            {errors.email && <small className="error">{errors.email.message}</small>}
          </label>

          <label className="field" htmlFor="password">
            <span>Password</span>
            <input id="password" type="password" placeholder="••••••••" {...register('password')} />
            {errors.password && <small className="error">{errors.password.message}</small>}
          </label>

          <label className="field" htmlFor="confirmPassword">
            <span>Confirm password</span>
            <input id="confirmPassword" type="password" placeholder="••••••••" {...register('confirmPassword')} />
            {errors.confirmPassword && <small className="error">{errors.confirmPassword.message}</small>}
          </label>

          <button className="primary-link" type="submit">
            Save settings
          </button>

          {isSubmitSuccessful && <p className="success">Settings saved successfully.</p>}
        </form>
      </section>
    </main>
  );
}

export default SpecificPromptPage;
