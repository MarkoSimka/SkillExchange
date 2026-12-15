import { MaterialIcon } from "../common/MaterialIcon";

interface MentorPaginationProps {
  page?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
}

export function MentorPagination({
  page = 1,
  totalPages = 1,
  onPageChange,
}: MentorPaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <div className="mt-8 flex justify-center items-center gap-2">
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange?.(page - 1)}
        className="w-10 h-10 rounded-lg border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-colors disabled:opacity-40"
      >
        <MaterialIcon icon="chevron_left" className="text-[20px]" />
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onPageChange?.(p)}
          className={`w-10 h-10 rounded-lg flex items-center justify-center text-label-md font-label-md transition-colors ${
            p === page
              ? "bg-primary text-on-primary"
              : "border border-outline-variant text-on-surface hover:bg-surface-container-low"
          }`}
        >
          {p}
        </button>
      ))}

      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onPageChange?.(page + 1)}
        className="w-10 h-10 rounded-lg border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-colors disabled:opacity-40"
      >
        <MaterialIcon icon="chevron_right" className="text-[20px]" />
      </button>
    </div>
  );
}
