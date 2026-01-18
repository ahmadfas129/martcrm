import * as jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_jwt_key_change_this_12345';

export interface DecodedToken {
  email: string;
  sub: string;
  role: string;
  iat: number;
  exp: number;
}

export function verifyToken(token: string): DecodedToken | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as DecodedToken;
    return decoded;
  } catch (error) {
    return null;
  }
}

export function generateToken(email: string, userId: string, role: string): string {
  return jwt.sign(
    { email, sub: userId, role },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}
