import React from 'react';

function SkeletonCard() {
  
  const skeletonArray = Array.from({ length: 20 });

  return (
    <>
      {skeletonArray.map((_, index) => (
        <div key={index} className="skeleton-card">
          <div className="skeleton skeleton-img"></div>
          <div className="skeleton skeleton-name"></div>
          <div className="skeleton skeleton-id"></div>
          <div className="skeleton skeleton-badge"></div>
        </div>
      ))}
    </>
  );
}

export default SkeletonCard;
