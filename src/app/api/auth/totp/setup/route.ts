import { NextRequest, NextResponse } from 'next/server';
import speakeasy from 'speakeasy';
import { adminDb } from '@/shared/config/firebase-admin';

export async function POST(req: NextRequest) {
	try {
		const { uid, email } = await req.json();

		console.log('[TOTP setup] Request body', { uid, email });

		if (!uid || !email) {
			return NextResponse.json({ error: 'uid y email son requeridos' }, { status: 400 });
		}

		const userRef = adminDb.doc(`talentlink_users/users/mfa/${uid}`);
		console.log('[TOTP setup] Reading existing MFA doc at', userRef.path);
		const snap = await userRef.get();

		let secretBase32: string | null = null;
		let otpauthUrl: string | null = null;
		let enabled = false;

		if (snap.exists) {
			const data = snap.data() as { secret: string; enabled?: boolean };
			enabled = !!data.enabled;

			if (enabled) {
				console.log('[TOTP setup] MFA already enabled for user, skipping QR payload');
				return NextResponse.json({
					alreadyConfigured: true,
					enabled: true,
				});
			}

			secretBase32 = data.secret;
			otpauthUrl = speakeasy.otpauthURL({
				secret: secretBase32,
				label: `TalentLink (${email})`,
				encoding: 'base32',
			});
			console.log('[TOTP setup] Reusing existing MFA secret');
		} else {
			const secret = speakeasy.generateSecret({
				name: `TalentLink (${email})`,
			});

			secretBase32 = secret.base32;
			otpauthUrl = secret.otpauth_url || null;

			console.log('[TOTP setup] Creating new MFA doc at', userRef.path);
			await userRef.set({
				secret: secretBase32,
				enabled: false,
				createdAt: new Date().toISOString(),
			});
		}

		if (!secretBase32) {
			console.error('[TOTP setup] Missing secret after processing request', { uid });
			return NextResponse.json({ error: 'Configuración de MFA incompleta' }, { status: 409 });
		}

		if (!otpauthUrl) {
			otpauthUrl = speakeasy.otpauthURL({
				secret: secretBase32,
				label: `TalentLink (${email})`,
				encoding: 'base32',
			});
		}

		return NextResponse.json({
			otpauthUrl,
			base32: secretBase32,
			alreadyConfigured: false,
			enabled,
		});
	} catch (error) {
		console.error('Error en TOTP setup:', error);
		return NextResponse.json({ error: 'Error al iniciar configuración MFA' }, { status: 500 });
	}
}

