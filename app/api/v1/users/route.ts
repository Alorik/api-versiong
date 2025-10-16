import { NextResponse } from "next/server";

// GET /api/v1/users
export async function GET() {
  const users = [
    { id: 1, name: "Alice v1" },
    { id: 2, name: "Bob v1" },
  ];

  return NextResponse.json({
    version: "v1",
    message: "User list from API v1",
    data: users,
  });
}
