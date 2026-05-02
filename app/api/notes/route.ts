import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import connectToDatabase from "@/lib/db";
import Note from "@/models/Note";
// eslint-disable-next-line @typescript-eslint/no-require-imports
const pdfParse = require("pdf-parse");

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    
    // @ts-expect-error mongoose types for session.user.id
    const notes = await Note.find({ userId: session.user.id }).sort({ createdAt: -1 });

    return NextResponse.json(notes);
  } catch (error) {
    console.error("GET Notes Error:", error);
    return NextResponse.json({ error: "Failed to fetch notes" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const title = formData.get("title") as string;
    const type = formData.get("type") as string; // 'text' or 'pdf'
    
    let content = "";

    if (type === "pdf") {
      const file = formData.get("file") as File;
      if (!file) {
        return NextResponse.json({ error: "No PDF file provided" }, { status: 400 });
      }
      
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const data = await pdfParse(buffer);
      content = data.text;
    } else {
      content = formData.get("content") as string;
    }

    if (!title || !content) {
      return NextResponse.json({ error: "Title and content are required" }, { status: 400 });
    }

    await connectToDatabase();
    
    const newNote = await Note.create({
      // @ts-expect-error session.user.id is string but user is strictly typed
      userId: session.user.id,
      title,
      content,
    });

    return NextResponse.json(newNote, { status: 201 });
  } catch (error: any) {
    console.error("POST Note Error:", error);
    return NextResponse.json({ error: error.message || "Failed to create note" }, { status: 500 });
  }
}
