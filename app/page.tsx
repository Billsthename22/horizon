'use client';

import React from 'react';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8F9FA]">
      <Link 
        href="/SALESREP/Dashboard"
        className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-blue-700 transition-colors"
      >
        Customer Success
      </Link>
    </div>
  );
}

/*
import React, { useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle standard login logic here
    console.log({ email, password, rememberMe });
  };

  const handleSSO = () => {
    // Handle Single Sign-On logic here
    console.log('Initiating SSO...');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8F9FA] px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-[440px] space-y-8 rounded-xl border border-gray-100 bg-white p-8 shadow-sm">
        
        {/\* Branding / Logo Header *\/}
        <div className="flex flex-col items-center justify-center text-center">
          <div className="flex items-center gap-2 text-[#0F172A]">
            {/\* Simple representation of the Ouranos Logo *\/}
            <svg
              className="h-6 w-6 text-[#1E3A8A]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
            <span className="text-xl font-bold tracking-tight">Ouranos</span>
          </div>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
            Enterprise CRM Ecosystem
          </p>
        </div>

        {/\* Login Form Container *\/}
        <div>
          <div className="mb-6">
            <h2 className="text-sm font-semibold text-[#0F172A]">
              Sign in to Ouranos CRM
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Enter your credentials to access your workspace.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/\* Email Field *\/}
            <div>
              <label htmlFor="email" className="block text-[11px] font-bold uppercase tracking-wider text-gray-500">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="mt-1 block w-full rounded-md border border-gray-200 px-3 py-2 text-sm placeholder-gray-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            {/\* Password Field *\/}
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-[11px] font-bold uppercase tracking-wider text-gray-500">
                  Password
                </label>
                <a href="#" className="text-[11px] font-medium text-gray-400 hover:text-gray-600">
                  Forgot password?
                </a>
              </div>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1 block w-full rounded-md border border-gray-200 px-3 py-2 text-sm placeholder-gray-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            {/\* Remember Me Checkbox *\/}
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <label htmlFor="remember-me" className="ml-2 block text-xs text-gray-500 select-none">
                Remember this device for 30 days
              </label>
            </div>

            {/\* Submit Button *\/}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-1 rounded-md bg-[#76C7B7] py-2 text-sm font-medium text-white shadow-sm hover:bg-[#65b5a6] focus:outline-none focus:ring-2 focus:ring-[#76C7B7] focus:ring-offset-2 transition-colors"
            >
              Sign In
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </form>

          {/\* Divider & SSO Option *\/}
          <div className="mt-4">
            <button
              onClick={handleSSO}
              type="button"
              className="flex w-full items-center justify-center gap-2 rounded-md border border-gray-200 bg-white py-2 text-xs font-medium text-gray-600 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              {/\* Simple generic box icon to mimic the square logo marker in the image *\/}
              <span className="h-3 w-3 rounded-sm bg-black"></span>
              Continue with Single Sign-On
            </button>
          </div>
        </div>

        {/\* Footer Links *\/}
        <div className="pt-4 text-center text-[10px] text-gray-400 border-t border-gray-50">
          <p>© 2026 Ouranos Technologies</p>
          <div className="mt-1 flex justify-center space-x-3">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
            <a href="#" className="hover:underline">Security</a>
          </div>
        </div>

      </div>
    </div>
  );
}
*/