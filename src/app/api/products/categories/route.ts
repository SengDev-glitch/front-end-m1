import { NextResponse } from "next/server";

const API = process.env.DUMYAPI_API_URL;

export async function GET() {
  try {
    if (!API) throw new Error("API URL is not configured");

    const res = await fetch(`${API}/products/categories`);

    if (!res.ok) {
      return NextResponse.json(
        { message: "Failed to fetch categories" },
        { status: res.status },
      );
    }

    return NextResponse.json(await res.json());
  } catch (error) {
    console.error("categories route error:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}