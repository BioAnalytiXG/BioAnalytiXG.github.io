import { overview } from "@/lib/discovery";

export const dynamic = "force-static";

export function GET() {
  return new Response(overview(true), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
