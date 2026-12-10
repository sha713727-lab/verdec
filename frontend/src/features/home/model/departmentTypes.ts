export type HomeDepartmentCard = {
  id?: string;
  slug?: string;
  number: string;
  name: string;
  descriptor: string;
  copy: string;
  href: string;
};

export type HomeDepartmentsSection = {
  eyebrow: string;
  heading: string;
  items: HomeDepartmentCard[];
};
