import Link from "next/link";
import { FaFeatherPointed, FaFlask, FaLandmark, FaChild, FaLayerGroup } from "react-icons/fa6";
import SectionHeading from "@/components/ui/SectionHeading";

const cats = [
  { name: "Fiction", icon: FaFeatherPointed }, { name: "Science", icon: FaFlask },
  { name: "History", icon: FaLandmark }, { name: "Kids", icon: FaChild },
  { name: "Others", icon: FaLayerGroup },
];

export default function TopCategories() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading title="Top Categories" subtitle="Jump straight into the shelf you love." />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {cats.map(({ name, icon: Icon }) => (
            <Link key={name} href={`/books?category=${name}`}
              className="flex h-full flex-col items-center gap-3 rounded-2xl border border-base-300 bg-base-100 p-6 transition hover:border-primary hover:shadow-lg">
              <Icon className="text-3xl text-primary" />
              <span className="font-semibold">{name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}