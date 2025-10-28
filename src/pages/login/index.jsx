import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setUser } from '../../redux/userSlice';
import { setLoading } from '../../redux/loaderSlice';
import AnimatedInput from '../../components/common/animated-input';
import ValidationError from '../../components/common/validation-error';
import { loginSchema, signupSchema } from '../../validation/schemas';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isFlipped, setIsFlipped] = useState(false);

  // Separate states for each form
  const [loginValues, setLoginValues] = useState({
    username: '',
    password: '',
  });
  const [signupValues, setSignupValues] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  // Separate error states
  const [loginErrors, setLoginErrors] = useState({});
  const [signupErrors, setSignupErrors] = useState({});

  // Common validation handler
  const validateForm = async (schema, values, setErrorFn) => {
    try {
      await schema.validate(values, { abortEarly: false });
      setErrorFn({});
      return true;
    } catch (err) {
      const newErrors = {};
      err.inner.forEach((e) => (newErrors[e.path] = e.message));
      setErrorFn(newErrors);
      return false;
    }
  };

  // Login handler
  const handleLogin = async () => {
    const valid = await validateForm(loginSchema, loginValues, setLoginErrors);
    if (!valid) return;

    dispatch(setLoading(true));
    setTimeout(() => {
      dispatch(setUser({ name: 'John Doe', token: 'mock-token' }));
      dispatch(setLoading(false));
      navigate('/dashboard');
    }, 1500);
  };

  // Signup handler
  const handleSignup = async () => {
    const valid = await validateForm(
      signupSchema,
      signupValues,
      setSignupErrors
    );
    if (!valid) return;

    dispatch(setLoading(true));
    setTimeout(() => {
      dispatch(setUser({ name: 'New User', token: 'mock-token' }));
      dispatch(setLoading(false));
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className='relative flex items-center justify-center min-h-[calc(100vh-5rem)] bg-[#0b0b0f] text-white overflow-hidden'>
      {/* Background lights */}
      <div className='absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.05),transparent_70%)]'></div>
      <div className='absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.04),transparent_80%)]'></div>

      {/* Flip container */}
      <div
        className={`relative w-96 h-[540px] transition-transform duration-700 transform-style-preserve-3d ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* LOGIN SIDE */}
        <div className='absolute inset-0 bg-white/5 backdrop-blur-2xl text-white rounded-2xl border border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.1)] flex flex-col justify-center items-center px-8 backface-hidden'>
          <h2 className='text-3xl font-extrabold mb-10'>Welcome Back</h2>

          <div className='relative w-full mb-4'>
            <AnimatedInput
              label='Username'
              delayStep={50}
              value={loginValues.username}
              onChange={(val) =>
                setLoginValues({ ...loginValues, username: val })
              }
            />
            <ValidationError message={loginErrors.username} />
          </div>

          <div className='relative w-full mb-4'>
            <AnimatedInput
              label='Password'
              delayStep={50}
              type='password'
              showToggle
              value={loginValues.password}
              onChange={(val) =>
                setLoginValues({ ...loginValues, password: val })
              }
            />
            <ValidationError message={loginErrors.password} />
          </div>

          <button
            onClick={handleLogin}
            className='w-full mt-8 bg-gradient-to-r from-gray-200 to-gray-400 text-gray-900 py-2.5 rounded-lg 
                       font-semibold hover:scale-[1.03] transition-all'
          >
            Login
          </button>

          <p className='text-sm mt-6 text-gray-400'>
            Don’t have an account?{' '}
            <button
              onClick={() => setIsFlipped(true)}
              className='text-white font-semibold hover:underline'
            >
              Sign up
            </button>
          </p>
        </div>

        {/* SIGNUP SIDE */}
        <div
          className='absolute inset-0 bg-white/5 backdrop-blur-2xl text-white rounded-2xl border border-white/10 
                        shadow-[0_0_30px_rgba(255,255,255,0.1)] flex flex-col justify-center items-center px-8 rotate-y-180 backface-hidden'
        >
          <h2 className='text-3xl font-extrabold mb-10'>Create Account</h2>

          {[
            { key: 'fullName', label: 'Full Name', type: 'text' },
            { key: 'email', label: 'Email', type: 'email' },
            {
              key: 'password',
              label: 'Password',
              type: 'password',
              showToggle: true,
            },
            {
              key: 'confirmPassword',
              label: 'Confirm Password',
              type: 'password',
              showToggle: true,
            },
          ].map(({ key, label, type, showToggle }) => (
            <div key={key} className='relative w-full mb-4'>
              <AnimatedInput
                label={label}
                delayStep={50}
                type={type}
                showToggle={showToggle}
                value={signupValues[key]}
                onChange={(val) =>
                  setSignupValues({ ...signupValues, [key]: val })
                }
              />
              <ValidationError message={signupErrors[key]} />
            </div>
          ))}

          <button
            onClick={handleSignup}
            className='w-full mt-8 bg-gradient-to-r from-gray-200 to-gray-400 text-gray-900 py-2.5 rounded-lg 
                       font-semibold hover:scale-[1.03] transition-all'
          >
            Sign Up
          </button>

          <p className='text-sm mt-6 text-gray-400'>
            Already have an account?{' '}
            <button
              onClick={() => setIsFlipped(false)}
              className='text-white font-semibold hover:underline'
            >
              Log in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
