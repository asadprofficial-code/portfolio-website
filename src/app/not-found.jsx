import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="container-site py-24 text-center">
      <h1 className="h1">Page not found</h1>
      <p className="lead mt-4">This address no longer exists or is misspelled.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">Go to the homepage</Link>
        <Link href="/sv-se" className="btn-primary">Till svenska startsidan</Link>
      </div>
    </section>
  );
}
