import { cookies } from "next/headers";
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";

/**
 * Creates a cookie-aware Supabase client for server components and route handlers.
 */
export function supabaseServer() {
  const cookieStore = cookies();
  // Next.js requires dynamic APIs like cookies() to be read once,
  // then passed as a function into auth-helpers.
  return createServerComponentClient({
    cookies: () => cookieStore,
  });
}


