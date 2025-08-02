import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks";
import { loginStart, loginSuccess, loginFailure } from "@/lib/redux/slices/authSlice";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";

// Form validation schema
const formSchema = z.object({
  email: z
    .string()
    .email("Please enter a valid email address")
    .min(1, "Email is required"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(100, "Password must be less than 100 characters"),
});

// Mock user credentials for simulation
const mockUsers = [
  {
    id: "1",
    email: "admin@example.com",
    password: "admin123",
    name: "Admin User",
    role: "Admin",
  },
  {
    id: "2",
    email: "editor@example.com",
    password: "editor123",
    name: "Editor User",
    role: "Editor",
  },
  {
    id: "3",
    email: "viewer@example.com",
    password: "viewer123",
    name: "Viewer User",
    role: "Viewer",
  },
];

export default function Login() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.auth);
  const [demoAccount, setDemoAccount] = useState("admin");

  // Configure form
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "admin@example.com",
      password: "admin123",
    },
  });

  // Submit handler
  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      dispatch(loginStart());
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Find user
      const user = mockUsers.find(u => u.email === values.email && u.password === values.password);
      
      if (user) {
        // Omit password from user object
        const { password, ...userWithoutPassword } = user;
        dispatch(loginSuccess(userWithoutPassword));
        navigate('/dashboard');
      } else {
        dispatch(loginFailure("Invalid email or password"));
      }
    } catch (error) {
      dispatch(loginFailure("An error occurred during login"));
    }
  };

  // Switch demo account
  const switchDemoAccount = (accountType: string) => {
    setDemoAccount(accountType);
    switch (accountType) {
      case "admin":
        form.setValue("email", "admin@example.com");
        form.setValue("password", "admin123");
        break;
      case "editor":
        form.setValue("email", "editor@example.com");
        form.setValue("password", "editor123");
        break;
      case "viewer":
        form.setValue("email", "viewer@example.com");
        form.setValue("password", "viewer123");
        break;
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Admin Dashboard</CardTitle>
          <CardDescription>Sign in to access your admin panel</CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert variant="destructive" className="mb-4">
              <ExclamationTriangleIcon className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="your@email.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="••••••••" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button 
                type="submit" 
                className="w-full mt-2"
                disabled={loading}
              >
                {loading ? "Signing In..." : "Sign In"}
              </Button>
            </form>
          </Form>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4">
          <div className="text-sm text-slate-500 text-center">
            Select a demo account for quick access
          </div>
          <div className="flex gap-2 justify-center">
            <Button
              variant={demoAccount === "admin" ? "default" : "outline"}
              size="sm"
              onClick={() => switchDemoAccount("admin")}
            >
              Admin
            </Button>
            <Button
              variant={demoAccount === "editor" ? "default" : "outline"}
              size="sm"
              onClick={() => switchDemoAccount("editor")}
            >
              Editor
            </Button>
            <Button
              variant={demoAccount === "viewer" ? "default" : "outline"}
              size="sm"
              onClick={() => switchDemoAccount("viewer")}
            >
              Viewer
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}