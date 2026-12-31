import { profile as p, skills, projects, services } from "@/data/portfolio";
export function answer(query: string) {
  const q = query.toLowerCase();
  if (/github/.test(q) && /project|website|repo/.test(q))
    return projects
      .filter((p) => p.repo)
      .map((p) => p.title)
      .join(" · ");
  const match = projects.find(
    (v) => q.includes(v.title.toLowerCase()) || q.includes(v.slug),
  );
  if (match)
    return (
      match.title +
      " — " +
      match.description +
      " " +
      match.stack.join(", ") +
      ". " +
      match.status +
      "."
    );
  if (/contact|email|reach|github|linkedin|phone|mobile|call/.test(q))
    return [p.email, p.phone, p.linkedin, p.github].filter(Boolean).join(" · ");
  if (/available|availability|hire|work for/.test(q))
    return p.available
      ? "Praveen is available for work. See Contact to discuss an opportunity."
      : "Please check directly with Praveen about availability.";
  if (/project|built|portfolio/.test(q))
    return projects
      .filter((v) => !/\bai\b/.test(q) || v.categories.includes("AI"))
      .map((v) => v.title)
      .join(" · ");
  if (/skill|technolog|stack|tool|language/.test(q))
    return Object.values(skills).flat().join(" · ");
  if (/education|degree|study/.test(q)) return p.education;
  if (/services/.test(q)) return services.map((s) => s[0]).join(" · ");
  return "I only have portfolio information. Ask about skills, projects, education, services, availability or contact details.";
}
