import { IPropUserLogin, IPropUserRegister } from '@/interfaces/props';
import React, { useState } from 'react';
import { fetchRoute } from './fetchRoute';
import { redirect } from 'next/navigation';
import { toast } from 'sonner';
import { setCookie } from '@/app/actions';

export function useRegister() {
  const [inputRegister, setInputRegister] = useState<IPropUserRegister>({
    name: '',
    username: '',
    email: '',
    password: ''
  });

  const handleChangeRegister = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setInputRegister({
      ...inputRegister,
      [name]: value
    });
  };

  const handleSubmitRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const response = await fetch(`${fetchRoute}/register`, {
      method: 'POST',
      headers: {
        'Content-type': 'application/json'
      },
      body: JSON.stringify(inputRegister)
    });

    const data = await response.json();
    if (!response.ok) {
      toast.error('Invalid input', {
        description: data.message
      });
      return data;
    } else {
      toast.success('Success', {
        description: 'Now please login to your account'
      });
      redirect('/login');
    }
  };

  return { handleChangeRegister, handleSubmitRegister, inputRegister };
}

export function useLogin() {
  const [inputLogin, setInputLogin] = useState<IPropUserLogin>({
    email: '',
    password: ''
  });

  const handleChangeLogin = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setInputLogin({
      ...inputLogin,
      [name]: value
    });
  };

  const handleSubmitLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const response = await fetch(`${fetchRoute}/login`, {
      method: 'POST',
      headers: {
        'Content-type': 'application/json'
      },
      body: JSON.stringify(inputLogin)
    });

    const data = await response.json();
    if (!response.ok) {
      toast.error('Login failed', {
        description: data.message
      });
      return data;
    } else {
      setCookie('access_token', data.access_token);
      toast.success('Welcome back!', {
        description: 'Now you can use all of our features freely'
      });
      redirect('/');
    }
  };

  return { handleChangeLogin, handleSubmitLogin, inputLogin };
}
