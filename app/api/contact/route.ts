import { contact } from "@/lib/schema";
import { deliver, mailReady } from "@/lib/mail";
import { body } from "@/lib/guard";
export async function POST(req: Request) {
  const input = await body(req, "contact", 4);
  if (input instanceof Response) return input;
  const result = contact.safeParse(input);
  if (!result.success)
    return Response.json(
      { message: "Check all fields and try again." },
      { status: 400 },
    );
  if (!mailReady())
    return Response.json(
      { message: "Email delivery is not configured." },
      { status: 503 },
    );
  try {
    await deliver(result.data);
    return Response.json({
      message: "Message accepted for delivery. Thank you!",
    });
  } catch {
    return Response.json(
      { message: "Delivery failed. Please try again later." },
      { status: 502 },
    );
  }
}
