"use client";

export default function Avatar() {
  return (
    <div className="flex-shrink-0">
      <div className="w-32 h-32 sm:w-48 sm:h-48 rounded-full overflow-hidden shadow-lg border-4 border-white">
        <img
          src="/avatar.jpg"
          alt="Avatar"
          className="w-full h-full object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'%3E%3Crect fill='%23ddd' width='256' height='256'/%3E%3Ctext fill='%23999' font-family='sans-serif' font-size='64' x='50%25' y='50%25' text-anchor='middle' dominant-baseline='middle'%3EYY%3C/text%3E%3C/svg%3E";
          }}
        />
      </div>
    </div>
  );
}
