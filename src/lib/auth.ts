import { SignJWT, jwtVerify } from "jose";
const key = () => new TextEncoder().encode(process.env.AUTH_SECRET || "");
export const sign = () =>
  new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .sign(key());
export async function verify(t?: string) {
  if (!t || !process.env.AUTH_SECRET) return false;
  try {
    await jwtVerify(t, key());
    return true;
  } catch {
    return false;
  }
}
