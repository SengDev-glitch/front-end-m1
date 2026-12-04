import { NextResponse } from "next/server";

const API = process.env.DUMYAPI_API_URL;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    const { slug } = await params;

    if (!API) {
      throw new Error("API URL is not configured");
    }

    const res = await fetch(
      `${API}/products/category/${encodeURIComponent(slug)}`,
    );

    if (!res.ok) {
      return NextResponse.json(
        { message: "Failed to fetch products" },
        { status: res.status },
      );
    }

    const data = await res.json();

    return NextResponse.json(data.products); 
  } catch (error) {
    console.error("category route error:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}