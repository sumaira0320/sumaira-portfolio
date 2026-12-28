import { profilePhotoUrl } from "@/lib/profilePhoto";

export async function GET() {
  return Response.redirect(profilePhotoUrl, 302);
}
