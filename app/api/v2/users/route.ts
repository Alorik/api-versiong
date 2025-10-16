import { NextResponse } from "next/server";

type User = {
  id: number;
  name: string;
  email: string;
};

// GET /api/v2/users
export async function GET() {
  const users: User[] = [
    { id: 1, name: "Alice v2", email: "alice@example.com" },
    { id: 2, name: "Bob v2", email: "bob@example.com" },
  ];

  return NextResponse.json({
    version: "v2",
    message: "Enhanced user list from API v2",
    total: users.length,
    users,
  });
}
