import Link from "next/link";

export default function Contact() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center space-y-6 bg-yellow-50">
      <h1 className="text-3xl md:text-4xl font-bold text-yellow-700">
        Contact Me
      </h1>
      <p className="text-gray-700">
        You can reach me at:{" "}
        <a
          href="mailto:mubasharhassan@example.com"
          className="text-blue-600 underline"
        >
          mubasharhassan@example.com
        </a>
      </p>

      <Link
        href="/"
        className="px-4 py-2 rounded-md bg-yellow-600 text-white hover:bg-yellow-700"
      >
        Back to Home
      </Link>
    </main>
  );
}
