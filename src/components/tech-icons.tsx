import type { SVGProps } from 'react';

export const VercelIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    fill="currentColor"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      fillRule="evenodd"
      d="M12 2L2 22h20L12 2z"
      clipRule="evenodd"
    />
  </svg>
);

export const NextJsIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    {...props}
  >
    <g clipPath="url(#clip0_4_2)">
      <line x1="56.5" y1="55" x2="56.5" y2="145" stroke="currentColor" strokeWidth="21"/>
      <line x1="141.5" y1="55" x2="141.5" y2="145" stroke="url(#paint0_linear_4_2_next)" strokeWidth="21"/>
      <line x1="59.4615" y1="62.6124" x2="159.461" y2="163.612" stroke="url(#paint1_linear_4_2_next)" strokeWidth="21"/>
      <circle cx="100" cy="100" r="95.5" stroke="currentColor" strokeWidth="9"/>
    </g>
    <defs>
      <linearGradient id="paint0_linear_4_2_next" x1="130.5" y1="55" x2="130.5" y2="145" gradientUnits="userSpaceOnUse">
        <stop offset="0.482392" stopColor="currentColor"/>
        <stop offset="0.690344" stopColor="hsl(var(--background))"/>
      </linearGradient>
      <linearGradient id="paint1_linear_4_2_next" x1="51.6447" y1="70.3518" x2="151.645" y2="171.352" gradientUnits="userSpaceOnUse">
        <stop offset="0.513967" stopColor="currentColor"/>
        <stop offset="1" stopColor="hsl(var(--background))"/>
      </linearGradient>
      <clipPath id="clip0_4_2">
        <rect width="200" height="200" fill="white"/>
      </clipPath>
    </defs>
  </svg>
);

export const FirebaseIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path d="M4.686 21.373l.254-1.018-2.274-1.284 10.134-17.532 2.768 1.48L5.432 19.825l-1.002.564.256-1.016zM5.38 20.24l9.08-15.68-1.57-1.01-9.08 15.68 1.57 1.01z" />
    <path d="M18.99 7.394l-2.07-3.58-10.19 5.86 2.06 3.58 10.2-5.86zM9.544 9.19l-1.03-1.79 5.1-2.93 1.03 1.79-5.1 2.93zM22.04 18.93l-3.05-5.264-9.352 5.4 3.05 5.263 9.352-5.4zM12.79 18.57l-1.52-2.63 4.67-2.7 1.53 2.63-4.68 2.7z" />
  </svg>
);
