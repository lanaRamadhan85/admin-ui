import React from "react";
import AuthLayout from "../components/Layouts/AuthLayout";
import FormSignUp from "../components/Fragments/FormSignUp";

function signUp() {
  return (
    <AuthLayout>
      <div className="text-center font-bold text-2xl text-defaultBlack mt-4">
        Create an account
      </div>
      <FormSignUp />
    </AuthLayout>
  );
}

export default signUp;
