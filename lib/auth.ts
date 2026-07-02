import jwt from "jsonwebtoken";

const secret = process.env.JWT_SECRET || "family-finance-secret";

export function signToken(payload: Record<string, unknown>) {
  return jwt.sign(payload, secret, { expiresIn: "7d" });
}

export function verifyToken(token: string) {
  return jwt.verify(token, secret) as Record<string, unknown>;
}

export function getTokenFromRequest(request: Request) {
  const authorization = request.headers.get("authorization");
  if (authorization?.startsWith("Bearer ")) {
    return authorization.replace("Bearer ", "");
  }
  return null;
}

export function getUserFromRequest(request: Request) {
  const token = getTokenFromRequest(request);
  if (!token) {
    return null;
  }

  try {
    return verifyToken(token);
  } catch {
    return null;
  }
}
