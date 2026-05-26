export default function ApiSection() {
  return (
    <section className="apiSection" id="documentation">
      <div className="apiContent">
        <h1>REST API endpoints</h1>
        <p>
          Customize and use existing data structure to
          <br />
          implement your server easily.
        </p>
      </div>
      <div className="apiCodeWrapper">
        <div className="apiCodeBox">
          <div className="windowTop">
            <span className="red"></span>
            <span className="yellow"></span>
            <span className="green"></span>
          </div>
          <pre>
{`const getTopCategories = async () => {
  const response = await axios.get("/api/categories");
  return response.data;
};
const getPopularProducts = async () => {
  const response = await axios.get("/api/products");
  return response.data;
};
const getFeaturedProducts = async () => {
  const response = await axios.get("/api/featured");
  return response.data;
};`}
          </pre>
        </div>
      </div>
    </section>
  );
}