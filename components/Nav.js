import Link from "next/link";

export default function Nav() {
  return (
    <nav>
      <Link href="/">Главная</Link>
      <Link href="/timeline">Таймлайн</Link>
      <Link href="/stages">Этапы</Link>
      <Link href="/events">События</Link>
      <Link href="/map">Карта</Link>
      <Link href="/media">Медиа</Link>
      <Link href="/analytics">Аналитика</Link>
      <Link href="/sources">Источники</Link>
    </nav>
  );
}