import { IPropUserRegister } from '@/interfaces/props';
import React, { useState } from 'react';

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

  const handleSubmitRegister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // TODO: Logic Register
    alert(JSON.stringify(inputRegister, null, 2));
  };

  return { handleChangeRegister, handleSubmitRegister, inputRegister };
}
