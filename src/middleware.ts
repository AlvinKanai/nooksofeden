// middleware.ts 
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const m = url.pathname.match(/^\/our-nooks\/([^/]+)$/);
  if (m) {
    const lower = m[1].toLowerCase();
    if (m[1] !== lower) {
      url.pathname = `/our-nooks/${lower}`;
      return NextResponse.redirect(url);
    }
  }
  return NextResponse.next();
}
