/*
 * login.tsx
 * Login screen with React Hook Form + Zod (Week 8 and 12 pattern).
 * Input: email and password. Processing: Zod checks the fields, then signIn() calls Supabase.
 * Output: on success AuthGuard moves the user to the tabs. On failure the error shows above the button.
 */
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import AuthLayout from "@/components/AuthLayout";
import Button from "@/components/Button";
import ErrorBox from "@/components/ErrorBox";
import TextField from "@/components/TextField";
import { useAuth } from "@/context/AuthContext";
import { loginSchema, type LoginForm } from "@/schemas/auth";

const Login = () => {
  const { signIn } = useAuth();
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
    mode: "onSubmit",
  });

  const onSubmit = async (values: LoginForm) => {
    setServerError(null);
    try {
      await signIn(values.email, values.password);
      // No navigation here: AuthGuard reacts to the new session
    } catch (e) {
      setServerError(e instanceof Error ? e.message : "Could not log in.");
    }
  };

  return (
    <AuthLayout title="Welcome back" footerText="New to PlanX?" footerLink="Get started" footerHref="/signup">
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
            autoComplete="current-password"
            placeholder="At least 6 characters"
            error={errors.password?.message}
          />
        )}
      />
      {serverError && <ErrorBox message={serverError} />}
      <Button title="Log in" onPress={handleSubmit(onSubmit)} loading={isSubmitting} />
    </AuthLayout>
  );
};

export default Login;
