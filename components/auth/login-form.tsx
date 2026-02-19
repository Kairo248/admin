"use client";

import { useActionState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { login } from "@/app/actions/auth";
import { Sparkles } from "lucide-react";

export function LoginForm() {
  const [state, formAction] = useActionState(
    async (_: unknown, formData: FormData) => {
      const result = await login(formData);
      if (result?.error) return { error: result.error };
      return null;
    },
    null as { error: string } | null
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-3 sm:p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center px-4 sm:px-6 pt-6 sm:pt-6">
          <div className="flex justify-center mb-2">
            <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Sparkles className="size-6" />
            </span>
          </div>
          <CardTitle className="text-xl sm:text-2xl">Nathi Salon Admin</CardTitle>
          <p className="text-sm text-muted-foreground">
            Sign in to manage your product catalog
          </p>
        </CardHeader>
        <CardContent className="px-4 sm:px-6 pb-6">
          <form action={formAction} className="space-y-4">
            {state?.error && (
              <p className="text-sm text-destructive bg-destructive/10 p-2 rounded">
                {state.error}
              </p>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="admin@nathi.com"
                required
                autoComplete="email"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
              />
            </div>
            <Button type="submit" className="w-full min-h-11" size="lg">
              Sign in
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
