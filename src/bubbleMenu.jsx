import { useState } from "react";

export default function BubbleMenu({
  logo,
  items = [],
  menuAriaLabel = "menu",
  menuBg = "#ffffff",
  menuContentColor = "#000000",
  useFixedPosition = false,
}) {
  const [open, setOpen] = useState(false);

  const containerStyles = {
    position: useFixedPosition ? "fixed" : "relative",
    top: useFixedPosition ? "20px" : "auto",
    left: useFixedPosition ? "20px" : "auto",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    zIndex: 1000
  };

  const bubbleStyles = {
    background: menuBg,
    color: menuContentColor,
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    fontWeight: 700,
    transition: "transform .2s ease",
  };

  const itemStyles = (bg, color, rotation) => ({
    background: bg,
    color,
    textDecoration: "none",
    padding: "10px 16px",
    borderRadius: "30px",
    fontSize: "14px",
    fontWeight: 600,
    transform: `rotate(${rotation}deg)`,
    transition: "all .3s ease",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    opacity: open ? 1 : 0,
    pointerEvents: open ? "auto" : "none"
  });

  return (
    <div style={containerStyles}>
      <button
        aria-label={menuAriaLabel}
        onClick={() => setOpen(!open)}
        style={bubbleStyles}
      >
        {logo || "Logo"}
      </button>

      {items.map((item, i) => (
        <a
          key={i}
          href={item.href}
          aria-label={item.ariaLabel}
          style={itemStyles(
            item.hoverStyles.bgColor,
            item.hoverStyles.textColor,
            item.rotation
          )}
        >
          {item.label}
        </a>
      ))}
    </div>
  );
}
