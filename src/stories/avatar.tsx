import React from "react";

type AvatarProps = {
  src?: string;
  name?: string;
  size?: number; // px
  alt?: string;
  shape?: "circle" | "square";
  fallbackColor?: string;
};

const getInitials = (name?: string) => {
  if (!name) return "?";
  return name
    .split(" ")
    .map(word => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

const Avatar: React.FC<AvatarProps> = ({
  src,
  name,
  size = 40,
  alt = "avatar",
  shape = "circle",
  fallbackColor = "#6B7280",
}) => {
  const initials = getInitials(name);

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: shape === "circle" ? "50%" : "8px",
        backgroundColor: fallbackColor,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        fontSize: size / 2.5,
        color: "#fff",
        fontWeight: 600,
        userSelect: "none",
      }}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      ) : (
        initials
      )}
    </div>
  );
};

export default Avatar;
