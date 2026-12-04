'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import PublicShell from '@/components/PublicShell';

export default function StaffLoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState('admin@northfield-hospital.org');
    const [password, setPassword] = useState('••••••••••••');

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        router.push('/staff/appointments/');
    };

    return (
        <PublicShell active="staff-login" mainClassName="workflow-main staff-login-main">
            <section className="workflow-heading">
                <p className="eyebrow"><span className="eyebrow-line"></span> HOSPITAL WORKSPACE</p>
                <h1>Welcome <em>back.</em></h1>
                <p>Sign in with your hospital administrator account to review appointment requests, referrals, beds, diagnostics, and operations.</p>
            </section>

            <section className="login-panel">
                <h2>Staff sign-in</h2>
                <form className="login-form" onSubmit={handleSubmit}>
                    <label>
                        Email address
                        <input name="email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
                    </label>
                    <label>
                        Password
                        <input name="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
                    </label>
                    <button className="request-button" type="submit">Sign in</button>
                </form>
            </section>

            <Link className="back-link" href="/">← Back to care directory</Link>
        </PublicShell>
    );
}
