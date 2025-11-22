import React, { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useLocation } from "react-router-dom";
import toast from "react-hot-toast";

export default function ForgotPassword(){
  const { resetPassword } = useAuth();
  const location = useLocation();
  const prefill = location.state?.email || "";
  const [email, setEmail] = useState(prefill);

  const handleReset = async (e) => {
    e.preventDefault();
    try {
      await resetPassword(email);
      toast.success("Password reset email sent. Check your mailbox.");
      // optionally open Gmail in new tab to let user see the link (mailbox)
      window.open("https://mail.google.com/mail/u/0/#inbox", "_blank");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div style={{padding:20}}>
      <h2>Reset Password</h2>
      <form onSubmit={handleReset}>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        <button type="submit">Send Reset Email</button>
      </form>
    </div>
  );
}
