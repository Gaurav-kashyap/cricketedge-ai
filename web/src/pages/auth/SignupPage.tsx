import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { UserRole } from "../../types";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";

export function SignupPage() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("player");
  const [error, setError] = useState("");

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await signup(email, password, role, displayName);
      navigate("/");
    } catch {
      setError("Unable to create account");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4">
      <form onSubmit={onSubmit} className="w-full max-w-md space-y-4 rounded-xl border border-slate-800 bg-brand p-6">
        <h2 className="text-2xl font-semibold">Signup</h2>
        <Input value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="Full name" required />
        <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
        <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
        <select
          className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2"
          value={role}
          onChange={(e) => setRole(e.target.value as UserRole)}
        >
          <option value="coach">Coach (Admin)</option>
          <option value="player">Player</option>
          <option value="parent">Parent</option>
        </select>
        {error ? <p className="text-sm text-red-400">{error}</p> : null}
        <Button type="submit" className="w-full">Create Account</Button>
        <p className="text-sm text-slate-400">Already registered? <Link className="text-accent" to="/login">Login</Link></p>
      </form>
    </div>
  );
}
