import { question } from "@/lib/schema";
import { answer } from "@/lib/faq";
import { body } from "@/lib/guard";
export async function POST(req: Request) {
  const input = await body(req, "assistant", 30);
  if (input instanceof Response) return input;
  const result = question.safeParse(input);
  return result.success
    ? Response.json({ message: answer(result.data.query) })
    : Response.json({ message: "Enter 2–240 characters." }, { status: 400 });
}
