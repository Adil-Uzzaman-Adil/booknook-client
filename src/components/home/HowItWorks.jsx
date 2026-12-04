import { FaCirclePlus, FaBookOpenReader, FaArrowRotateLeft } from "react-icons/fa6";
import SectionHeading from "@/components/ui/SectionHeading";

const steps = [
  { icon: FaCirclePlus, title: "1. Add a book", text: "Upload a cover, add the details and set how many copies you have." },
  { icon: FaBookOpenReader, title: "2. Borrow a book", text: "Pick any available book and borrow it for 7 days with one click." },
  { icon: FaArrowRotateLeft, title: "3. Return a book", text: "Done reading? Return it from My Borrows so the next reader can enjoy it." },
];

export default function HowItWorks() {
  return (
    <section className="bg-base-200 py-16">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading title="How Borrowing Works" subtitle="Three simple steps from shelf to reader." />
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }) => (
            <div key={title} className="h-full rounded-2xl border border-base-300 bg-base-100 p-8 text-center">
              <Icon className="mx-auto mb-4 text-4xl text-primary" />
              <h3 className="mb-2 text-xl font-semibold">{title}</h3>
              <p className="opacity-70">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}