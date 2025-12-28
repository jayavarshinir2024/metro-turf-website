import { useEffect, useState } from "react";

export default function BounceCards({
  images = [],
  containerWidth = 500,
  containerHeight = 250,
  animationDelay = 0.5,
  animationStagger = 0.1,
  transformStyles = [],
  enableHover = true,
}) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), animationDelay * 1000);
    return () => clearTimeout(timer);
  }, [animationDelay]);

  return (
    <div
      style={{
        width: containerWidth,
        height: containerHeight,
        position: "relative",
        margin: "auto",
      }}
    >
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt="card"
          style={{
            position: "absolute",
            width: "180px",
            height: "220px",
            objectFit: "cover",
            borderRadius: "20px",
            boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
            left: "50%",
            top: "50%",
            transform: loaded
              ? `${transformStyles[index] || ""} translate(-50%, -50%)`
              : "translate(-50%, -200%) rotate(0deg)",
            transition: `all 0.9s cubic-bezier(.25,.8,.25,1) ${
              index * animationStagger
            }s`,
            cursor: enableHover ? "pointer" : "default",
          }}
        />
      ))}
    </div>
  );
}
