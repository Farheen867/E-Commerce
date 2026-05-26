const technologies = [
  { icon: "⚛️", title: "React.Js" },
  { icon: "𝐍", title: "Next.Js" },
  { icon: "TS", title: "Typescript" },
  { icon: "<💅>", title: "Styled Component" },
  { icon: "⬡", title: "Styled System" },
  { icon: "🧾", title: "React Slick" },
  { icon: "📊", title: "Chart.Js" },
  { icon: "</>", title: "Python" },
];
export default function TechnologySection() {
  return (
    <section className="technologySection" id="technologies">
      <h1 className="technologyTitle">
        TECHNOLOGIES USED
      </h1>
      <div className="technologyGrid">
        {technologies.map((item, index) => (
          <div className="technologyCard" key={index}>
            <div className="technologyIcon">
              {item.icon}
            </div>
            <h3>{item.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}