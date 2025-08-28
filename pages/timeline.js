import Nav from "../components/Nav";
import { VerticalTimeline, VerticalTimelineElement } from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";

const timelineData = [
  {
    date: "2001",
    title: "Вторжение в Афганистан",
    description: "Начало новой эры асимметричных конфликтов.",
  },
  {
    date: "2003",
    title: "Иракская война",
    description: "Акцент на мобильности и точечных ударах.",
  },
  {
    date: "2014",
    title: "Конфликт в Украине",
    description: "Активное использование гибридных тактик.",
  },
  {
    date: "2020",
    title: "Рост дронов и ИИ",
    description: "Внедрение автономных систем и цифровых операций.",
  },
  {
    date: "2022",
    title: "Эволюция кибервойн",
    description: "Тактики кибербезопасности стали ключевыми.",
  },
  // Добавьте больше событий
];

export default function TimelinePage() {
  return (
    <>
      <Nav />
      <div className="container">
        <h2>Временная шкала развития тактики</h2>
        <VerticalTimeline>
          {timelineData.map((item, idx) => (
            <VerticalTimelineElement
              key={idx}
              date={item.date}
              iconStyle={{ background: "#2d3e50", color: "#fff" }}
            >
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </VerticalTimelineElement>
          ))}
        </VerticalTimeline>
      </div>
    </>
  );
}