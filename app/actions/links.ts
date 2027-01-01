"use server";

import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import connectDB from "@/lib/mongodb";
import { normalizeHttpUrl, normalizeTags, TEMP_USER_ID } from "@/lib/links";
import Link from "@/models/Link";

export interface SaveLinkInput {
  url: string;
  title: string;
  description?: string;
  image?: string;
  tags?: string | string[];
}

export type ActionResult<T = undefined> =
  | ({ ok: true } & (T extends undefined ? object : { data: T }))
  | { ok: false; error: string };

export async function saveLink(
  input: SaveLinkInput
): Promise<ActionResult<{ id: string }>> {
  const safeUrl = normalizeHttpUrl(input.url);
  if (!safeUrl) {
    return { ok: false, error: "Please enter a valid http or https URL." };
  }

  const title = input.title.trim().slice(0, 240);
  if (!title) {
    return { ok: false, error: "A title is required to save a link." };
  }

  const description = (input.description ?? "").trim().slice(0, 500);
  const image = input.image ? normalizeHttpUrl(input.image) ?? undefined : undefined;
  const tags = normalizeTags(input.tags);

  try {
    await connectDB();

    const created = await Link.create({
      url: safeUrl,
      title,
      description,
      image,
      tags,
      userId: TEMP_USER_ID, // TODO(Phase C): replace with session.user.id
    });

    revalidatePath("/dashboard");
    revalidatePath("/tag/[tagname]", "page");

    return { ok: true, data: { id: created._id.toString() } };
  } catch (error) {
    console.error("saveLink error:", error);
    return { ok: false, error: "Could not save link right now. Please try again." };
  }
}

export async function deleteLink(linkId: string): Promise<ActionResult> {
  if (!mongoose.Types.ObjectId.isValid(linkId)) {
    return { ok: false, error: "Invalid link identifier." };
  }

  try {
    await connectDB();

    const deleted = await Link.findOneAndDelete({
      _id: linkId,
      userId: TEMP_USER_ID, // TODO(Phase C): replace with session.user.id
    });

    if (!deleted) {
      return { ok: false, error: "Link not found." };
    }

    revalidatePath("/dashboard");
    revalidatePath("/tag/[tagname]", "page");

    return { ok: true };
  } catch (error) {
    console.error("deleteLink error:", error);
    return { ok: false, error: "Could not remove link right now. Please try again." };
  }
}
