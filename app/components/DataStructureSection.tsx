const models = [
  "Product model",
  "User model",
  "Shop model",
  "Order model",
  "Address model",
  "20+ more models",
];
export default function DataStructureSection() {
  return (
    <section className="dataSection">
      <div className="codeContainer">
        <div className="codeWindow">
          <div className="windowTop">
            <span className="red"></span>
            <span className="yellow"></span>
            <span className="green"></span>
          </div>
          <pre>
{`interface Product {
  unit?: any;
  slug: string;
  price: number;
  title: string;
  rating: number;
  discount: number;
  thumbnail: string;
  id: string;
  shop?: Shop;
  brand?: string;
  size?: string[];
  status?: string;
}`}
          </pre>
        </div>
      </div>
      <div className="dataContent">
        <h1>
          Data structure with
          <br />
          Typescript Data models
        </h1>
        <div className="modelList">
          {models.map((item, index) => (
            <div className="modelItem" key={index}>
              <span>✅</span>
              <p>{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}