import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

export function LoginPage() {
  const [uid, setUid] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock authentication - in production, this would call an API
    if (uid === "operator123" && password === "password") {
      localStorage.setItem("operatorLoggedIn", "true");
      localStorage.setItem("operatorUid", uid);
      navigate("/dashboard");
    } else {
      setError("Invalid credentials. Try uid: operator123, password: password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl">Healthcare Logging System</CardTitle>
          <CardDescription>
            Enter your operator credentials to access the system
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="uid">Operator UID</Label>
              <Input
                id="uid"
                type="text"
                placeholder="Enter operator UID"
                value={uid}
                onChange={(e) => setUid(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error && (
              <div className="text-sm text-red-600 bg-red-50 p-3 rounded-md">
                {error}
              </div>
            )}
            <Button type="submit" className="w-full">
              Login
            </Button>
          </form>
          <div className="mt-4 text-xs text-slate-500 bg-slate-100 p-3 rounded-md">
            <p className="font-medium mb-1">Demo Credentials:</p>
            <p>UID: operator123</p>
            <p>Password: password</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}