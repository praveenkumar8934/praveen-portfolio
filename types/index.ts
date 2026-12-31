export type Project = {
  slug: string;
  title: string;
  description: string;
  categories: string[];
  stack: string[];
  flow: string[];
  status: "Deployed" | "Completed" | "In development" | "Status unconfirmed";
  repo?: string;
  demo?: string;
  screenshot?: string;
};
export type Article = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  sample: boolean;
};
