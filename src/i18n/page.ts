export type Page = {
  pageTitle: string;
  description: string;
  title: string;
  intro: string;
  sections: {
    id: string;
    title: string;
    paragraphs?: string[];
    items?: string[];
    links?: { href: string; label: string }[];
  }[];
};
