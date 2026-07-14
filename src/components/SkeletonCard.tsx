import React from "react";

export const SkeletonCard = () => {
  return (
    <div className="w-full bg-neutral-900/50 rounded-2xl border border-neutral-800 overflow-hidden shadow-lg animate-pulse">
      {/* Top Image/Header area */}
      <div className="h-48 bg-neutral-800/80 w-full"></div>
      
      {/* Content area */}
      <div className="p-6 space-y-4">
        {/* Title skeleton */}
        <div className="h-6 bg-neutral-800 rounded-md w-3/4"></div>
        
        {/* Description skeleton */}
        <div className="space-y-2">
          <div className="h-4 bg-neutral-800 rounded-md w-full"></div>
          <div className="h-4 bg-neutral-800 rounded-md w-5/6"></div>
        </div>
        
        {/* Footer/Action skeleton */}
        <div className="pt-4 flex justify-between items-center">
          <div className="h-10 bg-neutral-800 rounded-lg w-1/3"></div>
          <div className="h-8 bg-neutral-800 rounded-full w-8"></div>
        </div>
      </div>
    </div>
  );
};

export const SkeletonPage = () => {
  return (
    <div className="min-h-screen bg-black p-8">
      <div className="h-10 bg-neutral-900 rounded-lg w-1/4 mb-8 animate-pulse"></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    </div>
  );
};
