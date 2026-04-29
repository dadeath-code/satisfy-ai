import { useState } from 'react';
import { Eye, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function SignupForm({ type = 'individual' }) {
  const navigate = useNavigate();
  const isBusiness = type === 'business';
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = isBusiness ? 'Company name is required' : 'Full name is required';
    }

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

    navigate(isBusiness ? '/login/business' : '/login/individual');
  };

  return (
    <form onSubmit={submit} className="w-full max-w-[46rem] rounded-[2rem] border border-slate-200 bg-white p-8 shadow-card transition-colors duration-300 ease-in-out dark:border-slate-800 dark:bg-slate-900 dark:shadow-none sm:p-12">
      {isBusiness && (
        <span className="mb-8 inline-flex rounded-full bg-periwinkle px-5 py-2 text-sm font-extrabold uppercase tracking-[0.1em] text-navy dark:bg-slate-800 dark:text-skyblue">
          For businesses
        </span>
      )}
      <h1 className="text-4xl font-extrabold tracking-tight text-ink dark:text-slate-100 sm:text-5xl">
        {isBusiness ? 'Create your workspace' : 'Create Account'}
      </h1>
      <p className="mt-4 text-xl text-slate-600 dark:text-slate-400">
        {isBusiness ? 'Start managing your premium portfolio today.' : 'Step into a world of refined travel management.'}
      </p>
      <div className="mt-10 space-y-7">
        <Field
          label={isBusiness ? 'Company Name' : 'Full Name'}
          name="name"
          onChange={handleChange}
          placeholder={isBusiness ? 'e.g. Grand Horizon Resorts' : 'Alexander Hamilton'}
          value={formData.name}
          error={errors.name}
        />
        <Field
          label={isBusiness ? 'Business Email' : 'Email Address'}
          name="email"
          onChange={handleChange}
          placeholder={isBusiness ? 'name@company.com' : 'alexander@satisfy.com'}
          value={formData.email}
          error={errors.email}
        />
        <Field
          label="Password"
          name="password"
          onChange={handleChange}
          placeholder={isBusiness ? 'Minimum 12 characters' : 'Password'}
          icon={<Eye size={24} />}
          type="password"
          value={formData.password}
          error={errors.password}
        />
        {!isBusiness && (
          <label className="flex items-center justify-between rounded-2xl border border-blue/20 bg-white px-5 py-4 transition-colors duration-300 dark:border-slate-700 dark:bg-slate-950">
            <span className="flex items-center gap-3">
              <Sparkles className="text-gold" size={20} />
              <span>
                <span className="block text-lg font-bold text-ink dark:text-slate-100">AI Concierge Access</span>
                <span className="text-sm text-slate-600 dark:text-slate-400">Enable smart stay recommendations</span>
              </span>
            </span>
            <span className="h-8 w-14 rounded-full bg-blue p-1 dark:bg-skyblue">
              <span className="block h-6 w-6 translate-x-6 rounded-full bg-white dark:bg-slate-950" />
            </span>
          </label>
        )}
      </div>
      <button className="mt-9 flex min-h-16 w-full items-center justify-center gap-3 rounded-2xl bg-royal px-8 text-lg font-bold text-white shadow-soft transition duration-300 hover:bg-navy dark:bg-skyblue dark:text-slate-950 dark:shadow-none dark:hover:bg-blue">
        {isBusiness ? 'Create Business Account' : 'Begin Journey'}
        <span aria-hidden>-&gt;</span>
      </button>
      <div className="mt-10 border-t border-slate-200 pt-8 text-center text-lg text-slate-700 dark:border-slate-800 dark:text-slate-300">
        {isBusiness ? 'Already have a business account?' : 'Already have an account?'}{' '}
        <Link className="font-bold text-blue dark:text-skyblue" to={isBusiness ? '/login/business' : '/login/individual'}>
          {isBusiness ? 'Sign in' : 'Login'}
        </Link>
      </div>
    </form>
  );
}

function Field({ label, name, onChange, placeholder, icon, type = 'text', value, error }) {
  return (
    <label className="block">
      <span className="mb-3 block text-sm font-extrabold uppercase tracking-[0.12em] text-navy dark:text-slate-300">
        {label}
      </span>
      <span className={`flex min-h-16 items-center rounded-2xl bg-mist px-5 text-slate-500 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-400 ${error ? 'ring-1 ring-red-500' : ''}`}>
        <input
          name={name}
          onChange={onChange}
          type={type}
          value={value}
          placeholder={placeholder}
          className="w-full border-0 bg-transparent text-lg text-ink outline-none placeholder:text-slate-500 dark:text-slate-100 dark:placeholder:text-slate-500"
        />
        {icon}
      </span>
      {error && <p className="mt-2 text-sm font-semibold text-red-500">{error}</p>}
    </label>
  );
}
