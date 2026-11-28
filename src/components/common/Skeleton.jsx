import React from 'react';

/**
 * Skeleton Primitive Component
 */
export const Skeleton = ({ className = '', rounded = 'rounded-xl' }) => {
  return (
    <div
      className={`bg-slate-200/80 animate-pulse ${rounded} ${className}`}
      aria-hidden="true"
    />
  );
};

/**
 * SkeletonCard Component
 * Metric / stat card loading placeholder
 */
export const SkeletonCard = () => {
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-8 w-8 rounded-xl" />
      </div>
      <Skeleton className="h-8 w-20" />
      <Skeleton className="h-3 w-36" />
    </div>
  );
};

/**
 * SkeletonTableRow Component
 */
export const SkeletonTableRow = ({ columns = 5 }) => {
  return (
    <tr className="border-b border-slate-100">
      {Array.from({ length: columns }).map((_, idx) => (
        <td key={idx} className="py-3.5 px-4">
          <Skeleton className={`h-4 ${idx === 0 ? 'w-32' : 'w-20'}`} />
        </td>
      ))}
    </tr>
  );
};
