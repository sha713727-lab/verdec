export type InsightEditorValues = {
  slug: string;
  title: string;
  summary: string;
  role: "featured" | "index";
  sortOrder: number;
  department: string;
  format: string;
  titleLines: string;
  name: string;
  category: string;
  coverSrc: string;
  coverAlt: string;
  coverWidth: number;
  coverHeight: number;
  seoTitle: string;
  seoDescription: string;
  status: string;
};

export function buildInsightPayload(values: InsightEditorValues) {
  const titleLines = values.titleLines
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  return {
    slug: values.slug,
    title: values.title,
    summary: values.summary,
    role: values.role,
    sortOrder: values.sortOrder,
    department: values.department,
    format: values.format,
    author: "Verdechgroup Editorial",
    status: values.status,
    body: {
      titleLines: titleLines.length > 0 ? titleLines : [values.title],
      name: values.name || values.department,
      category: values.category || values.format,
    },
    cover: {
      src: values.coverSrc,
      alt: values.coverAlt,
      width: values.coverWidth,
      height: values.coverHeight,
      focalPoint: "50% 50%",
      mobileFocalPoint: "50% 50%",
      articleFocalPoint: "50% 50%",
      sourceUrl: "",
      credit: "",
    },
    seo: {
      title: values.seoTitle || values.title,
      description: values.seoDescription || values.summary,
    },
  };
}

export function emptyInsightEditorValues(): InsightEditorValues {
  return {
    slug: "",
    title: "",
    summary: "",
    role: "index",
    sortOrder: 1,
    department: "",
    format: "DESIGN NOTES",
    titleLines: "",
    name: "",
    category: "DESIGN NOTES",
    coverSrc: "",
    coverAlt: "",
    coverWidth: 1600,
    coverHeight: 900,
    seoTitle: "",
    seoDescription: "",
    status: "published",
  };
}
