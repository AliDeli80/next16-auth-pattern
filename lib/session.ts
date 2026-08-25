import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

// در پروژه واقعی این کلید باید در فایل .env.local باشد
const secretKey = "my-super-secret-key-for-development";
const encodedKey = new TextEncoder().encode(secretKey);

type SessionPayload = {
  userId: string;
  email: string;
  expiresAt: Date;
};

// تولید توکن
export async function encrypt(payload: SessionPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1h") // انقضا: ۱ ساعت
    .sign(encodedKey);
}

// خواندن و اعتبارسنجی توکن
export async function decrypt(session: string | undefined = "") {
  try {
    const { payload } = await jwtVerify(session, encodedKey, {
      algorithms: ["HS256"],
    });
    return payload as SessionPayload;
  } catch (error) {
    return null; // اگر توکن دستکاری شده یا منقضی شده باشد
  }
}
