import Nav from "../components/Nav";

const media = [
  {
    type: "photo",
    title: "Дроны на поле боя",
    url: "https://example.com/drone.jpg"
  },
  {
    type: "video",
    title: "Интервью с экспертом",
    url: "https://www.youtube.com/embed/example"
  }
];

export default function MediaPage() {
  return (
    <>
      <Nav />
      <div className="container">
        <h2>Медиа-архив</h2>
        {media.map((item, idx) =>
          item.type === "photo" ? (
            <div key={idx}>
              <h4>{item.title}</h4>
              <img src={item.url} alt={item.title} width="400" />
            </div>
          ) : (
            <div key={idx}>
              <h4>{item.title}</h4>
              <iframe width="400" height="250" src={item.url} title={item.title} />
            </div>
          )
        )}
      </div>
    </>
  );
}