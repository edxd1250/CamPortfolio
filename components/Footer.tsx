import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-graytext md:flex-row md:items-center md:justify-between md:px-10">
        <div>
          <p className="font-semibold text-navy">Cameron Nelson</p>
          <p className="mt-1">cameron.nelson5445@gmail.com</p>
        </div>
        <div className="flex gap-6">
          <Link href="/about" className="hover:text-navy">
            About
          </Link>
          <Link href="/programs" className="hover:text-navy">
            Programs
          </Link>
          <Link href="/contact" className="hover:text-navy">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
