// src/components/ProductSkeleton.jsx
export default function ProductSkeleton() {
  return (
    <div className="rounded-[--radius-card] overflow-hidden card-glass">
      <div className="skeleton aspect-[4/3]" />
      <div className="p-5 flex flex-col gap-3">
        <div className="skeleton h-5 w-3/4" />
        <div className="skeleton h-4 w-full" />
        <div className="skeleton h-4 w-2/3" />
        <div className="flex justify-between items-center mt-3 pt-3 border-t border-white/5">
          <div className="skeleton h-7 w-16" />
          <div className="skeleton h-8 w-24 rounded-full" />
        </div>
      </div>
    </div>
  );
}
