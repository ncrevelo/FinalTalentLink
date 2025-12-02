'use client';

import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useRouter } from 'next/navigation';
import { Button, Card, CardContent, Input, Alert } from '@/components/ui';

export const TwoFactorPage: React.FC = () => {
	const { user, userProfile, markMfaVerified } = useAuth();
	const router = useRouter();
	const [code, setCode] = useState('');
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	const handleVerify = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!user?.uid) return;
		setLoading(true);
		setError('');

		try {
			const res = await fetch('/api/auth/totp/verify-login', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ uid: user.uid, token: code }),
			});

			const data = await res.json();

			if (!res.ok || !data.success) {
				throw new Error(data.error || 'Código inválido');
			}
			markMfaVerified();
			if (userProfile?.role === 'HIRER') {
				router.push('/hirer/dashboard');
			} else if (userProfile?.role === 'ACTOR') {
				router.push('/actor/dashboard');
			} else {
				router.push('/dashboard');
			}
		} catch (err: any) {
			setError(err.message);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
			<div className="max-w-md w-full">
				<Card>
					<CardContent>
						<h2 className="text-2xl font-bold mb-4">Verificación en dos pasos</h2>
						<p className="text-sm text-gray-600 mb-4">
							Introduce el código de 6 dígitos generado por tu app autenticadora.
						</p>
						{error && <Alert type="error">{error}</Alert>}
						<form onSubmit={handleVerify} className="space-y-4">
							<Input
								label="Código de 6 dígitos"
								value={code}
								onChange={(e) => setCode(e.target.value)}
								maxLength={6}
								required
							/>
							<Button type="submit" isLoading={loading} className="w-full">
								Verificar
							</Button>
						</form>
					</CardContent>
				</Card>
			</div>
		</div>
	);
};

