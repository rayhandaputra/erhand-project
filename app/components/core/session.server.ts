import { createCookieSessionStorage } from "react-router";

const sessionSecret = process.env.SESSION_SECRET || "erhan-project-session-secret";

export const sessionStorage = createCookieSessionStorage({
  cookie: {
    name: "__session",
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    secrets: [sessionSecret],
    secure: process.env.NODE_ENV === "production",
  },
});

export async function getSession(request: Request) {
  const cookie = request.headers.get("Cookie");
  return sessionStorage.getSession(cookie);
}

export async function createSession(userId: string, redirectTo: string) {
  const session = await sessionStorage.getSession();
  session.set("userId", userId);
  return redirect(redirectTo, {
    headers: {
      "Set-Cookie": await sessionStorage.commitSession(session),
    },
  });
}

function redirect(url: string, init?: ResponseInit) {
  return new Response(null, {
    ...init,
    status: 302,
    headers: {
      ...init?.headers,
      Location: url,
    },
  });
}
