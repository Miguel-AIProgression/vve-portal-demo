import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Polis niet gevonden</h1>
        <p className="text-gray-600 mb-8">
          De door u gezochte polis kon niet worden gevonden.
        </p>
        <Link
          href="/"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Terug naar overzicht
        </Link>
      </div>
    </div>
  );
}
