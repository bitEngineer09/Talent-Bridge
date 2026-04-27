export function Background({ heroCount }) {
  const backgrounds = [
    "https://res.cloudinary.com/dapak9w0a/image/upload/v1771588857/hero2_jtiw6d.webp",
    "https://res.cloudinary.com/dapak9w0a/image/upload/v1771588857/hero4_goyhnp.webp",
    "https://res.cloudinary.com/dapak9w0a/image/upload/v1771588857/hero3_pb68lp.webp",
    "https://res.cloudinary.com/dapak9w0a/image/upload/v1771588857/hero1_bbhrtr.webp",
  ];

  return (
    <div className="absolute inset-0 w-full h-full">
      {backgrounds.map((bg, index) => (
        <img
          key={index}
          src={bg}
          alt={`Hero ${index + 1}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${heroCount === index ? "opacity-100 scale-100" : "opacity-0"
            }`}
          style={{
            transform: heroCount === index ? "scale(1.03)" : "scale(1)",
            transition: "opacity 1s ease-in-out, transform 6s ease-out",
          }}
        />
      ))}

      {/* Dark overlay — heavier at bottom for text legibility */}
      <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/40 to-black/10" />
      <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
    </div>
  )
}

export default Background