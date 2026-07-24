'use client';

import { authClient } from '@/lib/auth-client';
import { redirect } from 'next/navigation';
import { ChangeEvent, useState } from 'react';

const SignUp = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleSubmit(e: ChangeEvent<HTMLFormElement>) {
    e.preventDefault();

    // Handle Submit Logic!
    const { data, error } = await authClient.signUp.email({
      name: name,
      email: email,
      password: password,
      callbackURL: "/dashbaord",
    },
      {
        onRequest: (ctx) => {
          // Show Loading
          console.log('making the request...');
        },
        onSuccess: (ctx) => {
          // Redirect to the Dashboard or Sign in Page
          redirect('/dashboard');
        },
        onError: (ctx) => {
          // Display the Error Message
          console.log('err', ctx);
        },
      }
    );

    console.log('data', data);
  }

  const handleGoogleSignUp = async () => {
    const data = await authClient.signIn.social({
      provider: 'google',
    });
    console.log('data', data);
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <form className="flex flex-col gap-4 bg-zinc-800 p-4 mx-auto" onSubmit={handleSubmit}>
        <h1>SignUp</h1>
        <input
          className="border border-gray-600 p-2"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
        />
        <input
          className="border border-gray-600 p-2"
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email"
        />
        <input
          className="border border-gray-600 p-2"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Your password"
        />
        <button type="submit" className="bg-black text-white p-2 cursor-pointer">
          Signup
        </button>
        <h1>OR</h1>
        <button onClick={handleGoogleSignUp}>SignUp with Google</button>
      </form>
    </div>
  )
}

export default SignUp