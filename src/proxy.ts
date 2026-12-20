import { NextResponse, type NextRequest } from "next/server";
import { projects } from "@/data/projects";

const slugs = new Set(projects.map((p) => p.slug));

/**
 * With Cache Components, a notFound() thrown while streaming still answers
 * 200 (+ noindex). Checking the slug here returns a real 404 status for
 * unknown case studies, while rendering the normal not-found page.
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (slug && !slugs.has(slug)) {
    return NextResponse.rewrite(new URL("/404", request.url), { status: 404 });
  }
}

export const config = { matcher: "/work/:slug" };
