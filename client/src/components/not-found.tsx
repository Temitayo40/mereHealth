import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
export default function NotFound() {
  return (
    <main className="pt-28 min-h-[70vh] flex items-center justify-center bg-[hsl(210,20%,98%)]">
      <div className="text-center px-4">
        <div className="text-8xl font-bold text-[hsl(182,65%,35%)] mb-4">
          404
        </div>
        <h1 className="text-3xl font-bold text-[hsl(215,35%,14%)] mb-3">
          Page Not Found
        </h1>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist. Please check the URL or
          navigate back to our home page.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-[hsl(182,65%,35%)] hover:bg-[hsl(182,65%,30%)] text-white font-semibold px-6 py-3 rounded-xl transition-all"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>
      </div>
    </main>
  );
}
