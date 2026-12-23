import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap band">
      <h1 className="h1">Page not found</h1>
      <p className="lead mt-6">This address does not match a page on our site.</p>
      <Link href="/products" className="btn btn-primary mt-8">Browse products</Link>
    </div>
  );
}
