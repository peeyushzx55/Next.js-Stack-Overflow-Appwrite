"use client";

import { useAuthStore } from "@/store/Auth";
import { useState } from "react";

const LoginPage = () => {
  const { login } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLoginSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    //collect data
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");

    //validations
    if (!email || !password) {
      setError(() => "Please fill out all the fields");
      return;
    }

    //call the store
    setIsLoading(true);
    setError("");

    const loginResponse = await login(email.toString(), password.toString());

    if (loginResponse.error) {
      setError(() => loginResponse.error!.message);
    }

    setIsLoading(false);
  };

  return <div>LoginPage</div>;
};

export default LoginPage;
