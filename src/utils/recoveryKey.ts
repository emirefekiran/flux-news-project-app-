// Generate a recovery key in format FLUX-XXXX-XXXX-XXXX
export const generateRecoveryKey = (): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const generateSegment = () => {
    let segment = '';
    for (let i = 0; i < 4; i++) {
      segment += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return segment;
  };
  
  return `FLUX-${generateSegment()}-${generateSegment()}-${generateSegment()}`;
};

// Simple hash function for recovery key (client-side, for demo purposes)
// In production, this should be done server-side with proper bcrypt
export const hashRecoveryKey = async (key: string): Promise<string> => {
  const encoder = new TextEncoder();
  const data = encoder.encode(key);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
};

// Verify a recovery key against a hash
export const verifyRecoveryKey = async (key: string, hash: string): Promise<boolean> => {
  const keyHash = await hashRecoveryKey(key);
  return keyHash === hash;
};