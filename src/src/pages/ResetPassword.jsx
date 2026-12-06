import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/logo.svg';
import './Login.css';

// Landing page for the link in the password-reset email. Supabase turns the
// link's token into a temporary session, which lets the user set a new password.
function linkErrorFromUrl() {
  const params = new URLSearchParams(window.location.hash.slice(1) || window.location.search);
  return params.get('error_description');
}

export default function ResetPassword() {
  const { user, loading, updatePassword } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [linkError] = useState(linkErrorFromUrl);

  if (loading) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    setSubmitting(true);
    const { error: updateError } = await updatePassword(password);
    setSubmitting(false);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    setDone(true);
    setTimeout(() => navigate('/', { replace: true }), 1500);
  }

  if (!user) {
    return (
      <div className="login">
        <div className="login__card">
          <img src={logo} alt="" className="login__logo" />
          <p className="login__eyebrow">Reset password</p>
          <h1 className="login__title">Link expired</h1>
          <p className="login__error">
            {linkError || 'This reset link is invalid or has expired.'}
          </p>
          <Link to="/login" className="login__switch">
            Back to sign in to request a new link
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="login">
      <form className="login__card" onSubmit={handleSubmit}>
        <img src={logo} alt="" className="login__logo" />
        <p className="login__eyebrow">Reset password</p>
        <h1 className="login__title">Choose a new password</h1>
        <p className="login__hint">For {user.email}</p>

        <label className="login__field">
          <span>New password</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            minLength={6}
            required
          />
        </label>

        <label className="login__field">
          <span>Confirm new password</span>
          <input
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            autoComplete="new-password"
            minLength={6}
            required
          />
        </label>

        {error && <p className="login__error">{error}</p>}
        {done && <p className="login__message">Password updated. Taking you to your dashboard…</p>}

        <button type="submit" className="login__submit" disabled={submitting || done}>
          {submitting ? 'Please wait…' : 'Update password'}
        </button>
      </form>
    </div>
  );
}
