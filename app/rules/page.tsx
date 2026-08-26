import Link from 'next/link';

export default function Page() {
  return (
    <div className="flex h-screen w-full flex-col gap-5 bg-gray-900 p-2 text-white">
      <Link
        href="../"
        className="flex h-10 w-30 items-center justify-center rounded-2xl bg-blue-950 p-2"
      >
        ←Назад
      </Link>
      <h1>
        1. Игроки должны по очереди закрашивать прямоугольники шириной в 1
        клетку и длинной от 1 до 4 клеток.
      </h1>
      <h1>2. Игрок, закрасивший последнюю клетку, проиграл.</h1>
    </div>
  );
}
