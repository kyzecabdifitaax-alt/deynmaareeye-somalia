"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [resetMode, setResetMode] = useState(false);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange(
      (event) => {
        if (event === "PASSWORD_RECOVERY") {
          setResetMode(true);
          setMessage("Geli password cusub.");
        }
      }
    );

    return () => data.subscription.unsubscribe();
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setMessage("Email ama password waa khalad.");
      setLoading(false);
      return;
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", data.user.id)
      .single();

    if (profileError || profile?.role !== "super_admin") {
      await supabase.auth.signOut();
      setMessage("Akoontigan ma laha Super Admin access.");
    } else {
      setMessage("Super Admin login waa guulaystay!");
    }

    setLoading(false);
  }

  async function handleReset(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.updateUser({ password });

    if (error) {
      setMessage("Password-ka lama beddeli karin: " + error.message);
    } else {
      setMessage("Password-ka cusub waa la beddelay. Hadda waad geli kartaa.");
      setResetMode(false);
      setPassword("");
    }

    setLoading(false);
  }

  async function handleRecovery() {
    if (!email) {
      setMessage("Marka hore geli email-kaaga.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.resetPasswordForEmail(email);

    setMessage(
      error
        ? "Email lama diri karin: " + error.message
        : "Recovery email waa la diray. Gmail-kaaga hubi."
    );

    setLoading(false);
  }

  return (
    <main style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#f1f5f9",
      padding: "20px"
    }}>
      <form
        onSubmit={resetMode ? handleReset : handleLogin}
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "16px",
          width: "100%",
          maxWidth: "400px"
        }}
      >
        <h1>DeynMaareeye Somalia</h1>

        <h2>{resetMode ? "Reset Password" : "Super Admin Login"}</h2>

        {!resetMode && (
          <>
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ width: "100%", padding: "12px", margin: "8px 0 16px", boxSizing: "border-box" }}
            />
          </>
        )}

        <label>{resetMode ? "Password cusub" : "Password"}</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
          style={{ width: "100%", padding: "12px", margin: "8px 0 16px", boxSizing: "border-box" }}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "14px",
            background: "#0f766e",
            color: "white",
            border: "none",
            borderRadius: "8px"
          }}
        >
          {loading ? "Sug..." : resetMode ? "Beddel Password" : "Login"}
        </button>

        {!resetMode && (
          <button
            type="button"
            onClick={handleRecovery}
            disabled={loading}
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "12px",
              background: "white",
              border: "1px solid #0f766e",
              borderRadius: "8px"
            }}
          >
            Forgot Password?
          </button>
        )}

        <p>{message}</p>
      </form>
    </main>
  );
}

