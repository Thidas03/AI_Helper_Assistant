import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import connectToDatabase from "@/lib/db";
import Note from "@/models/Note";

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    
    // Find note and check ownership
    const note = await Note.findById(params.id);
    
    if (!note) {
      return NextResponse.json({ error: "Note not found" }, { status: 404 });
    }

    // @ts-expect-error checking equality with string id
    if (note.userId.toString() !== session.user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    await Note.findByIdAndDelete(params.id);

    return NextResponse.json({ message: "Note deleted successfully" });
  } catch (error) {
    console.error("DELETE Note Error:", error);
    return NextResponse.json({ error: "Failed to delete note" }, { status: 500 });
  }
}
