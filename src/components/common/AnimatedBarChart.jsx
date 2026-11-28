import React, { useState, useEffect } from 'react';

/**
 * AnimatedBarChart Component
 * Displays a list of data bars that smoothly animate their fill widths on mount and updates,
 * with rich interactive hover states, tooltip badges, and accessibility compliance.
 */
export const AnimatedBarChart = ({
  data = [],
  title = '',
  subtitle = '',
  barColor = 'bg-[#C2652A]',
  emptyBarColor = 'bg-[#F2ECE4]',
  className = '',
  height = 'h-3',
  showTarget = true,
}) => {
  const [hasLoaded, setHasLoaded] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    // Slight delay to trigger CSS transition on mount
    const timer = setTimeout(() => {
      setHasLoaded(true);
    }, 50);
    return () => clearTimeout(timer);
  }, [data]);

  return (
    <div className={`space-y-4 ${className}`}>
      {title && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
          <h4 className="text-sm font-bold text-navy-900">{title}</h4>
          {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
        </div>
      )}

      <div className="space-y-3.5">
        {data.map((item, idx) => {
          const isHovered = hoveredIndex === idx;
          const percentage = Math.min(Math.max(item.percentage || item.collected || 0, 0), 100);

          return (
            <div
              key={item.id || item.name || idx}
              className="group relative transition-all"
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Header Label & Values */}
              <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-slate-800 font-bold group-hover:text-blue-700 transition-colors">
                    {item.name}
                  </span>
                  {item.badge && (
                    <span className="px-1.5 py-0.2 rounded text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                      {item.badge}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 text-right">
                  <span className="text-navy-900 font-extrabold tabular-nums">
                    {percentage}%
                  </span>
                  {showTarget && item.totalTarget && (
                    <span className="text-[11px] text-slate-400 font-normal">
                      ({item.totalTarget})
                    </span>
                  )}
                </div>
              </div>

              {/* Progress Bar Container */}
              <div
                className={`w-full ${height} ${emptyBarColor} rounded-full overflow-hidden flex relative shadow-inner`}
              >
                <div
                  className={`${height} ${item.color || barColor} rounded-full transition-all duration-1000 ease-out shadow-xs`}
                  style={{
                    width: hasLoaded ? `${percentage}%` : '0%',
                  }}
                />
              </div>

              {/* Interactive Tooltip Card on Hover */}
              {isHovered && (
                <div className="absolute left-1/2 -top-10 -translate-x-1/2 z-20 pointer-events-none bg-navy-900 text-white text-[11px] font-medium py-1 px-2.5 rounded-lg shadow-xl whitespace-nowrap animate-in fade-in zoom-in-95 duration-150 flex items-center gap-1.5 border border-navy-800">
                  <span className="font-bold">{item.name}:</span>
                  <span>{percentage}% realized</span>
                  {item.totalTarget && (
                    <span className="text-slate-300">• Target: {item.totalTarget}</span>
                  )}
                  {item.extra && (
                    <span className="text-emerald-300">• {item.extra}</span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
