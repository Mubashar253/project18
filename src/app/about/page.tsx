import Link from "next/link";

export default function About() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center space-y-6 bg-green-50">
      <h1 className="text-3xl md:text-4xl font-bold text-green-700">
        About Me
      </h1>
      <p className="max-w-xl text-center text-gray-700">
        My name is <span className="font-semibold">Malik Mubashar Hassan</span>.
        I am learning Artificial Intelligence and Web Development. My focus is
        on building modern, clean, and responsive applications using the latest
        technologies.
      </p>

      <Link
        href="/"
        className="px-4 py-2 rounded-md bg-green-600 text-white hover:bg-green-700"
      >
        Back to Home
      </Link>
    </main>
  );
}
