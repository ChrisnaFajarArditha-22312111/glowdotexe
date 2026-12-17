"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FormField } from "@/components/ui/form-field";
import { loginAction, type LoginState } from "./actions";

const initialState: LoginState = {
  error: null,
};

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState,
  );

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md" padding="lg">
        <div className="mb-6 space-y-2 text-center">
          <h1 className="text-2xl font-semibold text-foreground">
            GLOWIFY CMS
          </h1>
          <p className="text-sm text-muted">
            Masuk untuk mengelola website Glowify.
          </p>
        </div>

        <form action={formAction} className="space-y-4">
          <FormField
            label="Email"
            name="email"
            type="email"
            placeholder="Masukkan email"
            autoComplete="username"
            required
          />

          <FormField
            label="Password"
            name="password"
            type="password"
            placeholder="Masukkan password"
            autoComplete="current-password"
            required
          />

          {state.error && (
            <p role="alert" className="text-sm text-danger">
              {state.error}
            </p>
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={isPending}
          >
            {isPending ? "Memproses..." : "Masuk"}
          </Button>
        </form>
      </Card>
    </main>
  );
}
