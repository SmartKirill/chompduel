import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 px-4 py-8">
      <h1 className="mb-6 text-center text-3xl font-bold text-gray-800 sm:mb-8 sm:text-4xl md:text-5xl">
        Добро пожаловать в Chomp Duel
      </h1>

      <div className="flex w-full max-w-md flex-col gap-4 sm:w-auto sm:max-w-none sm:flex-row sm:gap-6">
        <Link href="/game" className="w-full sm:w-auto">
          <button className="w-full transform rounded-xl bg-blue-600 px-6 py-4 text-lg font-semibold text-white shadow-md transition duration-200 ease-in-out hover:scale-105 hover:bg-blue-700 active:scale-95 sm:py-3 sm:text-base">
            Играть с ботом
          </button>
        </Link>

        <Link href="/rules" className="w-full sm:w-auto">
          <button className="w-full transform rounded-xl bg-green-600 px-6 py-4 text-lg font-semibold text-white shadow-md transition duration-200 ease-in-out hover:scale-105 hover:bg-green-700 active:scale-95 sm:py-3 sm:text-base">
            Правила
          </button>
        </Link>
      </div>
    </div>
  );
}
