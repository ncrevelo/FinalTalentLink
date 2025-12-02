'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useRouter } from 'next/navigation';
import { Button, Card, CardContent, Input, Alert } from '@/components/ui';

export const TwoFactorSetup: React.FC = () => {
	const { user } = useAuth();
	const router = useRouter();
	const [qrUrl, setQrUrl] = useState<string | null>(null);
	const [secret, setSecret] = useState<string | null>(null);
	const [code, setCode] = useState('');
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');
	const [success, setSuccess] = useState('');
	const [alreadyConfigured, setAlreadyConfigured] = useState(false);

	useEffect(() => {
		const init = async () => {
			if (!user?.uid || !user.email) return;
			setLoading(true);
			setError('');
			try {
				const res = await fetch('/api/auth/totp/setup', {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({ uid: user.uid, email: user.email }),
				});

				if (!res.ok) {
					const data = await res.json();
					throw new Error(data.error || 'No se pudo iniciar la configuración MFA');
				}

				const data = await res.json();

				if (data.alreadyConfigured) {
					setAlreadyConfigured(true);
					setTimeout(() => router.replace('/auth/two-factor'), 500);
					return;
				}

				setQrUrl(data.otpauthUrl);
				setSecret(data.base32);
			} catch (err: any) {
				setError(err.message);
			} finally {
				setLoading(false);
			}
		};

		init();
	}, [user]);

	const handleVerify = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!user?.uid) return;
		setLoading(true);
		setError('');
		setSuccess('');

		try {
			const res = await fetch('/api/auth/totp/verify-setup', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ uid: user.uid, token: code }),
			});

			const data = await res.json();

			if (!res.ok || !data.success) {
				throw new Error(data.error || 'Código inválido');
			}

			setSuccess('Autenticación en dos pasos activada correctamente.');
			setTimeout(() => router.push('/dashboard'), 1500);
		} catch (err: any) {
			setError(err.message);
		} finally {
			setLoading(false);
		}
	};

	if (alreadyConfigured) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
				<div className="max-w-md w-full">
					<Card>
						<CardContent>
							<h2 className="text-2xl font-bold mb-4">Autenticación en dos pasos</h2>
							<p className="text-sm text-gray-600 mb-4">Preparando tu verificación en dos pasos...</p>
							<div className="flex items-center justify-center">
								<div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" aria-label="Cargando" />
							</div>
						</CardContent>
					</Card>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
			<div className="max-w-md w-full">
				<Card>
					<CardContent>
						<h2 className="text-2xl font-bold mb-4">Configurar autenticación en dos pasos</h2>
						{error && <Alert type="error">{error}</Alert>}
						{success && <Alert type="success">{success}</Alert>}

						<ol className="list-decimal list-inside space-y-2 text-sm text-gray-700 mb-4">
							<li>Instala una app autenticadora (Google Authenticator, Authy, etc.).</li>
							<li>Escanea el código QR o ingresa la clave manual.</li>
							<li>Introduce el código de 6 dígitos para confirmar.</li>
						</ol>

						{qrUrl && (
							<div className="flex flex-col items-center mb-4">
								<img
									src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrUrl)}`}
									alt="QR MFA"
									className="mb-2"
								/>
								{secret && (
									<p className="text-xs text-gray-500 break-all">
										Clave manual: {secret}
									</p>
								)}
							</div>
						)}

						<form onSubmit={handleVerify} className="space-y-4">
							<Input
								label="Código de 6 dígitos"
								value={code}
								onChange={(e) => setCode(e.target.value)}
								maxLength={6}
								required
							/>
							<Button type="submit" isLoading={loading} className="w-full">
								Verificar y activar
							</Button>
						</form>
					</CardContent>
				</Card>
			</div>
		</div>
	);
};

