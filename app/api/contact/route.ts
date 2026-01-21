import { NextResponse } from "next/server";

type ContactPayload = {
  parentName: string;
  swimmerAge: string;
  experience: string;
  message: string;
};

export async function POST(request: Request) {
  const data = (await request.json()) as ContactPayload;
  console.log("Contact submission:", data);
  return NextResponse.json({ success: true });
}
