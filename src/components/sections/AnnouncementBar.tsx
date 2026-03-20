export default function AnnouncementBar() {
  return (
    <div className="bg-brand-950 text-white text-center py-2.5 px-4">
      <p className="text-xs font-medium tracking-wide">
        Free shipping on orders over $75 — Spring Collection now available{" "}
        <a
          href="/shop"
          className="underline underline-offset-2 hover:text-brand-200 transition-colors"
        >
          Shop Now
        </a>
      </p>
    </div>
  );
}
