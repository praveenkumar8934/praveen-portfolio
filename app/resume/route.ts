import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { profile as p, skills, projects } from "@/data/portfolio";
export async function GET() {
  const pdf = await PDFDocument.create(),
    page = pdf.addPage([612, 842]),
    font = await pdf.embedFont(StandardFonts.Helvetica),
    bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  let y = 789;
  function line(text: string, size = 10) {
    const face = size > 10 ? bold : font;
    let row = "";
    for (const word of text.split(" ")) {
      if (face.widthOfTextAtSize(row + word, size) > 526) {
        page.drawText(row, { x: 43, y, size, font: face });
        y -= size + 4;
        row = "";
      }
      row += word + " ";
    }
    page.drawText(row, {
      x: 43,
      y,
      size,
      font: face,
      color: size > 11 ? rgb(0.2, 0.23, 0.7) : rgb(0.08, 0.11, 0.2),
    });
    y -= size + 7;
  }
  line(p.name, 26);
  line(p.roles.join("  /  "), 12);
  line([p.email, p.phone].filter(Boolean).join("  |  "));
  line([p.github, p.linkedin].filter(Boolean).join("  |  "));
  y -= 8;
  line("Education", 15);
  line(p.education);
  y -= 8;
  line("Skills", 15);
  for (const [k, s] of Object.entries(skills)) {
    line(k, 11);
    line(s.join(", "));
  }
  y -= 8;
  line("Selected projects", 15);
  // Keep the PDF selection independent of additions to the website catalog.
  for (const slug of [
    "datapilot-ai",
    "ai-job-matcher",
    "ashwin",
    "smartdine",
    "lead-generation",
    "file2qr",
    "rag-assistant",
    "voice-assistant",
  ]) {
    const v = projects.find((p) => p.slug === slug);
    if (!v) continue;
    line(v.title, 11);
    line(v.description);
  }
  return new Response(Buffer.from(await pdf.save()), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Praveen-Kumar.pdf"',
    },
  });
}
