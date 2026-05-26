const features = [
  {
    icon: "🚀",
    title: "Fast Performance",
  },
  {
    icon: "🛍️",
    title: "Multi Vendor",
  },
  {
    icon: "📱",
    title: "Responsive Design",
  },
  {
    icon: "🔐",
    title: "Secure Payments",
  },
  {
    icon: "📊",
    title: "Analytics Dashboard",
  },
  {
    icon: "💳",
    title: "Payment Gateway",
  },
  {
    icon: "☁️",
    title: "Cloud Database",
  },
  {
    icon: "⚡",
    title: "Optimized UI",
  },
];

export default function Features() {
  return (
    <section className="featuresSection" id="features">
      <h1 className="featureHeading">POWERFUL FEATURES</h1>
      <div className="featuresGrid">
        {features.map((feature, index) => (
          <div className="featureCard" key={index}>
            <div className="featureIcon">{feature.icon}</div>
            <h3>{feature.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}