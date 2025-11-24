import { SignJWT, jwtVerify } from "jose";

const secret = process.env.AUTH_SECRET || "dev_secret_change_me";
const key = new TextEncoder().encode(secret);

export type Session = { user: { username: string } };

export async function createSessionToken(session: Session) {
  return await new SignJWT(session)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(key);
}

export async function verifySessionToken(token: string): Promise<Session | null> {
  try {
    const { payload } = await jwtVerify(token, key);
    return payload as unknown as Session;
  } catch {
    return null;
  }
}

export function isAuthedCookie(headersList: Headers): boolean {
  const cookie = headersList.get("cookie") || "";
  const match = cookie.match(/session=([^;]+)/);
  return Boolean(match?.[1]);
}


