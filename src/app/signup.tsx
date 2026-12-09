/*
 * signup.tsx
 * Sign up screen (flow: Welcome > Get Started > Registration > Create Account > Account created).
 * Uses React Hook Form + Zod with .refine() to check both passwords match.
 */
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import AuthLayout from "@/components/AuthLayout";
import Button from "@/components/Button";
import ErrorBox from "@/components/ErrorBox";
import TextField from "@/components/TextField";
import { useAuth } from "@/context/AuthContext";
import { signupSchema, type SignupForm } from "@/schemas/auth";

const SignUp = () => {
  const { signUp } = useAuth();
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
    defaultValues: { email: "", password: "", confirmPassword: "" },
    mode: "onSubmit",
  });

  const onSubmit = async (values: SignupForm) => {
    setServerError(null);
    try {
      await signUp(values.email, values.password);
    } catch (e) {
      setServerError(e instanceof Error ? e.message : "Could not make the account.");
    }
  };

  return (
    <AuthLayout title="Make an account" footerText="Already have an account?" footerLink="Log in" footerHref="/login">
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextField
            label="Email"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            placeholder="you@example.com"
            error={errors.email?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextField
            label="Password"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            secureTextEntry
            autoComplete="new-password"
            placeholder="At least 6 characters"
            error={errors.password?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="confirmPassword"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextField
            label="Confirm password"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            secureTextEntry
            placeholder="Type it again"
            error={errors.confirmPassword?.message}
          />
        )}
      />
      {serverError && <ErrorBox message={serverError} />}
      <Button title="Create account" onPress={handleSubmit(onSubmit)} loading={isSubmitting} />
    </AuthLayout>
  );
};

export default SignUp;
