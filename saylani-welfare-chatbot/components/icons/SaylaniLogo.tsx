
import React from 'react';

const SaylaniLogo: React.FC<{className?: string}> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="currentColor">
    <path d="M50,5A45,45,0,1,0,95,50,45,45,0,0,0,50,5Zm0,82A37,37,0,1,1,87,50,37,37,0,0,1,50,87Z" />
    <path d="M50,25a8,8,0,0,0-8,8,4,4,0,0,0,4,4,4,4,0,0,1,4,4,4,4,0,0,0,8,0,12,12,0,0,0-8-11.3V25Z" />
    <path d="M50,55a12,12,0,0,0-8,3.2V50a8,8,0,0,0-8-8,4,4,0,0,0-4,4,4,4,0,0,1-4,4,4,4,0,0,0,0,8,12,12,0,0,0,11.3,8H50a8,8,0,0,0,8-8,4,4,0,0,0-4-4,4,4,0,0,1-4-4Z" />
  </svg>
);

export default SaylaniLogo;
