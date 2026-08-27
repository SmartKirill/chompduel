import BackButton from '@/components/BackButton';

export default function Page() {
  return (
    <div className="flex h-screen w-full flex-col gap-5 bg-gray-900 p-2 text-white">
      <BackButton />
      <h1>
        1. Игроки должны по очереди закрашивать прямоугольники шириной в 1
        клетку и длинной от 1 до 4 клеток.
      </h1>
      <h1>2. Игрок, закрасивший последнюю клетку, проиграл.</h1>
    </div>
  );
}
