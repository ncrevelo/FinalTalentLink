declare module 'speakeasy' {
  interface GenerateSecretOptions {
    length?: number;
    name?: string;
    issuer?: string;
  }

  interface Secret {
    ascii: string;
    hex: string;
    base32: string;
    otpauth_url?: string;
  }

  interface TotpVerifyOptions {
    secret: string;
    token: string;
    encoding?: 'ascii' | 'hex' | 'base32';
    window?: number;
  }

  interface TotpGenerateOptions {
    secret: string;
    encoding?: 'ascii' | 'hex' | 'base32';
    step?: number;
    time?: number;
  }

  interface TotpInterface {
    verify(options: TotpVerifyOptions): boolean;
    generate(options: TotpGenerateOptions): string;
  }

  interface SpeakeasyModule {
    generateSecret(options?: GenerateSecretOptions): Secret;
    otpauthURL(options: { secret: string; label: string; issuer?: string; encoding?: 'ascii' | 'hex' | 'base32' }): string;
    totp: TotpInterface;
  }

  const speakeasy: SpeakeasyModule;
  export default speakeasy;
  export const totp: TotpInterface;
  export const generateSecret: SpeakeasyModule['generateSecret'];
  export const otpauthURL: SpeakeasyModule['otpauthURL'];
}
