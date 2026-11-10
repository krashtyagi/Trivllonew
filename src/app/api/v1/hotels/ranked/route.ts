import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const rawBase = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000")
      .trim()
      .replace(/\/+$/, "");
    const baseURL = rawBase.endsWith("/api/v1") ? rawBase : `${rawBase}/api/v1`;

    const searchParams = req.nextUrl.searchParams.toString();
    const url = searchParams
      ? `${baseURL}/hotels/ranked?${searchParams}`
      : `${baseURL}/hotels/ranked`;

    const authHeader = req.headers.get("authorization");
    const headers: Record<string, string> = {
      Accept: "application/json",
    };
    if (authHeader) headers["Authorization"] = authHeader;

    const res = await fetch(url, {
      headers,
      next: { revalidate: 60 },
    });

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error: any) {
    console.error("GET /api/v1/hotels/ranked proxy error:", error);
    return NextResponse.json(
      {
        success: false,
        message: error?.message || "Failed to fetch ranked hotels",
      },
      { status: 500 }
    );
  }
}

