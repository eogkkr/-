import Nav from "../components/Nav";

const stages = [
  {
    period: "2001–2010",
    summary: "Асимметричные конфликты, борьба с терроризмом, мобильные операции.",
  },
  {
    period: "2010–2020",
    summary: "Технологизация, внедрение дронов, гибридные войны.",
  },
  {
    period: "2020–2025",
    summary: "Рост кибертактик, ИИ, автономные системы, информационные войны.",
  },
];

export default function StagesPage() {
  return (
    <>
      <Nav />
      <div className="container">
        <h2>Этапы развития военной тактики</h2>
        <ul>
          {stages.map((stage, idx) => (
            <li key={idx}>
              <b>{stage.period}:</b> {stage.summary}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}