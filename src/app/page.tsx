import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center space-y-6 bg-blue-50">
      <h1 className="text-4xl md:text-5xl font-bold text-blue-700">
        Welcome to My Multipage Site
      </h1>
      <p className="max-w-xl text-center text-gray-700">
        Hi, I’m <span className="font-semibold">Malik Mubashar Hassan</span>, a
        student of Artificial Intelligence and Web Development. This is a simple
        multipage website built with Next.js 15, TypeScript, and Tailwind CSS.
      </p>

      <nav className="flex gap-4">
        <Link
          href="/about"
          className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
        >
          About
        </Link>
        <Link
          href="/contact"
          className="px-4 py-2 rounded-md border border-gray-400 hover:bg-gray-100"
        >
          Contact
        </Link>
      </nav>
    </main>
  );
}
