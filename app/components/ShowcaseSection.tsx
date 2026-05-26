export default function ShowcaseSection() {
  return (
    <section className="showcaseSection">
      <div className="imageContainer">
        <img
          src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
          alt="left"
          className="sideImage"
        />

        <img
          src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f"
          alt="center"
          className="centerImage"
        />

        <img
          src="https://images.unsplash.com/photo-1491553895911-0055eca6402d"
          alt="right"
          className="sideImage"
        />
      </div>

      <div className="figmaCard">
        <h3>
          Ready For <span>🎨</span>
        </h3>
      </div>
    </section>
  );
}