import Nav from "../components/Nav";

const sources = [
  {
    title: "Доклад RAND о военных конфликтах",
    link: "https://www.rand.org/pubs/research_reports.html"
  },
  {
    title: "Военный анализ Jane's",
    link: "https://www.janes.com/"
  },
  {
    title: "Журнал Foreign Affairs",
    link: "https://www.foreignaffairs.com/"
  }
];

export default function SourcesPage() {
  return (
    <>
      <Nav />
      <div className="container">
        <h2>Источники и литература</h2>
        <ul>
          {sources.map((src, idx) => (
            <li key={idx}>
              <a href={src.link} target="_blank" rel="noopener noreferrer">
                {src.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}