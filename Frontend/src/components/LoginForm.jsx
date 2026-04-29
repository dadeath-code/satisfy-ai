import { useState } from 'react';
import { BriefcaseBusiness, LockKeyhole, Mail, UserRound } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function LoginForm({ type = 'individual' }) {
  const navigate = useNavigate();
  const isBusiness = type === 'business';
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => {
      if (!current[name]) {
        return current;
      }

      const nextErrors = { ...current };
      delete nextErrors[name];
      return nextErrors;
    });
  };

  const submit = (event) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    window.localStorage.setItem('auth', isBusiness ? 'business' : 'individual');
    navigate(isBusiness ? '/business-dashboard' : '/dashboard/individual');
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-soft px-5 py-10 transition-colors duration-300 ease-in-out dark:bg-slate-950">
      {isBusiness && (
        <div className="luxury-image pointer-events-none absolute right-0 top-1/2 hidden h-[70vh] w-[26vw] -translate-y-1/2 rounded-l-[4rem] opacity-35 grayscale dark:opacity-20 lg:block" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85)' }} />
      )}
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] max-w-4xl flex-col items-center justify-center">
        <Link to="/" className="mb-14 flex items-center gap-3 text-5xl font-extrabold text-navy dark:text-slate-100">
          {isBusiness ? <BriefcaseBusiness size={46} /> : <UserRound size={44} />}
          SATISFY
        </Link>
        <p className="-mt-10 mb-12 text-sm font-bold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">
          {isBusiness ? 'Business Portal' : 'Individual Portal'}
        </p>
        <form onSubmit={submit} className="w-full max-w-[38rem] rounded-[2rem] border border-slate-200 bg-white p-8 shadow-card transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none sm:p-12">
          <h1 className="text-4xl font-extrabold text-ink dark:text-slate-100">Welcome Back</h1>
          <p className="mt-3 text-lg text-slate-600 dark:text-slate-400">
            {isBusiness ? 'Enter your credentials to manage your properties.' : 'Sign in to continue your curated travel experience.'}
          </p>
          <div className="mt-9 space-y-6">
            <Field
              icon={<Mail size={24} />}
              label={isBusiness ? 'Work Email' : 'Email Address'}
              name="email"
              onChange={handleChange}
              placeholder={isBusiness ? 'name@company.com' : 'name@email.com'}
              value={formData.email}
              error={errors.email}
            />
            <Field
              icon={<LockKeyhole size={24} />}
              label="Password"
              name="password"
              onChange={handleChange}
              placeholder="Password"
              type="password"
              value={formData.password}
              error={errors.password}
              link="Forgot password?"
            />
          </div>
          <label className="mt-7 flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
            <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-blue" />
            Remember this device for 30 days
          </label>
          <button className="mt-8 flex min-h-16 w-full items-center justify-center gap-3 rounded-2xl bg-royal text-lg font-bold text-white shadow-soft transition duration-300 hover:bg-navy dark:bg-skyblue dark:text-slate-950 dark:shadow-none dark:hover:bg-blue">
            {isBusiness ? 'Sign In to Dashboard' : 'Sign In'}
            <span aria-hidden>-&gt;</span>
          </button>
          {isBusiness && (
            <>
              <div className="my-9 border-t border-slate-200 pt-7 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
                Or continue with your SSO provider
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <button type="button" className="rounded-2xl border border-slate-200 py-4 text-lg font-semibold transition-colors dark:border-slate-700 dark:text-slate-200 dark:hover:border-skyblue">
                  Okta
                </button>
                <button type="button" className="rounded-2xl border border-slate-200 py-4 text-lg font-semibold transition-colors dark:border-slate-700 dark:text-slate-200 dark:hover:border-skyblue">
                  Azure AD
                </button>
              </div>
            </>
          )}
        </form>
        <p className="mt-8 text-lg text-slate-700 dark:text-slate-300">
          {isBusiness ? "Don't have a business account?" : "Don't have an account?"}{' '}
          <Link to={isBusiness ? '/signup/business' : '/signup/individual'} className="font-bold text-blue dark:text-skyblue">
            {isBusiness ? 'Apply for Partnership' : 'Create one'}
          </Link>
        </p>
        <footer className="mt-16 text-center text-xs uppercase tracking-[0.22em] text-slate-500">
          (c) 2024 SATISFY. Refined intelligence for hospitality.
        </footer>
      </div>
    </main>
  );
}

function Field({ icon, label, name, onChange, placeholder, type = 'text', value, error, link }) {
  return (
    <label className="block">
      <span className="mb-3 flex justify-between text-sm font-bold tracking-[0.12em] text-ink dark:text-slate-300">
        <span>{label}</span>
        {link && <a className="font-semibold text-blue dark:text-skyblue">{link}</a>}
      </span>
      <span className={`flex min-h-16 items-center gap-3 rounded-2xl bg-mist px-5 text-slate-500 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-400 ${error ? 'ring-1 ring-red-500' : ''}`}>
        {icon}
        <input
          name={name}
          onChange={onChange}
          type={type}
          value={value}
          placeholder={placeholder}
          className="w-full border-0 bg-transparent text-lg text-ink outline-none placeholder:text-slate-500 dark:text-slate-100 dark:placeholder:text-slate-500"
        />
      </span>
      {error && <p className="mt-2 text-sm font-semibold text-red-500">{error}</p>}
    </label>
  );
}
