import { NextRequest, NextResponse } from 'next/server';
import { adminDb } from '@/shared/config/firebase-admin';

export async function POST(req: NextRequest) {
  try {
    const { uid } = await req.json();

    if (!uid) {
      return NextResponse.json({ error: 'El uid es requerido' }, { status: 400 });
    }

    const docRef = adminDb.doc(`talentlink_users/users/mfa/${uid}`);
    const snapshot = await docRef.get();

    if (!snapshot.exists) {
      return NextResponse.json({ error: 'No se encontró configuración MFA para este usuario' }, { status: 404 });
    }

    const data = snapshot.data() as { enabled?: boolean } | undefined;

    if (!data) {
      return NextResponse.json({ error: 'La configuración de MFA está incompleta' }, { status: 409 });
    }

    const alreadyDisabled = !data.enabled;

    await docRef.set(
      {
        enabled: false,
        disabledAt: new Date().toISOString(),
      },
      { merge: true }
    );

    if (alreadyDisabled) {
      return NextResponse.json({
        success: true,
        message: 'La autenticación en dos pasos ya estaba desactivada',
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[TOTP disable] Error disabling MFA', error);
    return NextResponse.json({ error: 'No se pudo desactivar la autenticación en dos pasos' }, { status: 500 });
  }
}
