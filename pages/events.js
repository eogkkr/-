import Nav from "../components/Nav";

const events = [
  {
    year: 2001,
    event: "Вторжение в Афганистан",
    impact: "Становление новых методов ведения боевых действий.",
  },
  {
    year: 2003,
    event: "Иракская война",
    impact: "Использование высокоточных вооружений.",
  },
  {
    year: 2014,
    event: "Конфликт в Украине",
    impact: "Гибридные методы, тактика малых групп.",
  },
  {
    year: 2022,
    event: "Кибератаки на инфраструктуру",
    impact: "Киберпространство стало новым театром войны.",
  },
  // Добавьте больше событий
];

export default function EventsPage() {
  return (
    <>
      <Nav />
      <div className="container">
        <h2>Ключевые события</h2>
        <table>
          <thead>
            <tr>
              <th>Год</th>
              <th>Событие</th>
              <th>Влияние</th>
            </tr>
          </thead>
          <tbody>
            {events.map((ev, idx) => (
              <tr key={idx}>
                <td>{ev.year}</td>
                <td>{ev.event}</td>
                <td>{ev.impact}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}