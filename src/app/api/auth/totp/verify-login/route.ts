import { NextRequest, NextResponse } from 'next/server';
import speakeasy from 'speakeasy';
import { adminDb } from '@/shared/config/firebase-admin';

export async function POST(req: NextRequest) {
	try {
		const { uid, token } = await req.json();

		console.log('[TOTP verify-login] Request body', { uid, token });

		if (!uid || !token) {
			return NextResponse.json({ error: 'uid y token son requeridos' }, { status: 400 });
		}

		const userRef = adminDb.doc(`talentlink_users/users/mfa/${uid}`);
		console.log('[TOTP verify-login] Reading MFA doc at', userRef.path);
		const snap = await userRef.get();

		if (!snap.exists) {
			return NextResponse.json({ error: 'MFA no está configurado para este usuario' }, { status: 404 });
		}

		const data = snap.data() as { secret: string; enabled?: boolean };

		if (!data.enabled) {
			return NextResponse.json({ error: 'MFA no está habilitado para este usuario' }, { status: 400 });
		}

		const verified = speakeasy.totp.verify({
			secret: data.secret,
			encoding: 'base32',
			token,
			window: 1,
		});

		if (!verified) {
			return NextResponse.json({ success: false, error: 'Código inválido' }, { status: 400 });
		}

		return NextResponse.json({ success: true });
	} catch (error) {
		console.error('Error en verify-login TOTP:', error);
		return NextResponse.json({ error: 'Error al verificar código MFA' }, { status: 500 });
	}
}

