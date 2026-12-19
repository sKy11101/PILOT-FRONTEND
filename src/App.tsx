
import { useState } from 'react'
import {
  Eye,
  EyeOff,
  User,
  Lock,
  Smartphone,
  ArrowRight,
} from 'lucide-react'

function App() {
  const [loginMethod, setLoginMethod] = useState<'password' | 'otp'>('password')
  const [showPassword, setShowPassword] = useState<true | false>(false) 

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-8">

      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">

        {/* Logo */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-2xl font-bold text-white">
            B
          </div>

          <h1 className="text-3xl font-bold text-gray-900">
            Welcome to the brand website
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Login to continue to your account
          </p>
        </div>

        {/* Login Tabs */}
        <div className="mb-6 grid grid-cols-2 rounded-xl bg-gray-100 p-1">
          <button
            onClick={() => setLoginMethod('password')}
            className={`rounded-lg py-3 text-sm font-semibold transition ${
              loginMethod === 'password'
                ? 'bg-white text-indigo-600 shadow'
                : 'text-gray-500'
            }`}
          >
            Password Login
          </button>

          <button
            onClick={() => setLoginMethod('otp')}
            className={`rounded-lg py-3 text-sm font-semibold transition ${
              loginMethod === 'otp'
                ? 'bg-white text-indigo-600 shadow'
                : 'text-gray-500'
            }`}
          >
            OTP Login
          </button>
        </div>

        {/* Login Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            alert(
              loginMethod === 'password'
                ? 'Login submitted'
                : 'OTP request submitted'
            )
          }}
          className="space-y-5"
        >

          {/* Username / Mobile */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              {loginMethod === 'password' ? 'Username' : 'Mobile Number'}
            </label>

            <div className="relative">
              {loginMethod === 'password' ? (
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />
              ) : (
                <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />
              )}

              <input
                type={loginMethod === 'password' ? 'text' : 'tel'}
                placeholder={
                  loginMethod === 'password'
                    ? 'Enter your username'
                    : 'Enter mobile number'
                }
                required
                className="w-full rounded-xl border border-gray-200 py-3.5 pl-12 pr-4 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>
          </div>

          {/* Password */}
          {loginMethod === 'password' ? (
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Password
              </label>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  required
                  className="w-full rounded-xl border border-gray-200 py-3.5 pl-12 pr-12 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>

              <div className="mt-3 text-right">
                <button
                  type="button"
                  className="text-sm font-semibold text-indigo-600 hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
            </div>
          ) : (
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                OTP
              </label>

              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="Enter 6-digit OTP"
                className="w-full rounded-xl border border-gray-200 px-4 py-3.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
              <p className="mt-2 text-xs text-gray-400">
                Request an OTP to your registered mobile number.
              </p>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 font-semibold text-white transition hover:bg-indigo-700"
          >
            {loginMethod === 'password' ? 'Login' : 'Verify OTP'}
            <ArrowRight size={18} />
          </button>
        </form>

        {/* Sign Up */}
        <p className="mt-8 text-center text-sm text-gray-500">
          Don't have an account?{' '}
          <button
            type="button"
            className="font-semibold text-indigo-600 hover:underline"
          >
            Sign Up
          </button>
        </p>

      </div>
    </div>
  )
}

export default App
