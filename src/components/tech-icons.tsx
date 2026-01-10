'use client';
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
    width="200"
    height="200"
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <g clipPath="url(#clip0_4_2_next)">
      <line
        x1="56.5"
        y1="55"
        x2="56.5"
        y2="145"
        stroke="currentColor"
        strokeWidth="21"
      />
      <line
        x1="141.5"
        y1="55"
        x2="141.5"
        y2="145"
        stroke="url(#paint0_linear_4_2_next)"
        strokeWidth="21"
      />
      <line
        x1="59.4615"
        y1="62.6124"
        x2="159.461"
        y2="163.612"
        stroke="url(#paint1_linear_4_2_next)"
        strokeWidth="21"
      />
      <circle cx="100" cy="100" r="95.5" stroke="currentColor" strokeWidth="9" />
    </g>
    <defs>
      <linearGradient
        id="paint0_linear_4_2_next"
        x1="130.5"
        y1="55"
        x2="130.5"
        y2="145"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0.482392" stopColor="currentColor" />
        <stop offset="0.690344" stopColor="hsl(var(--background))" />
      </linearGradient>
      <linearGradient
        id="paint1_linear_4_2_next"
        x1="51.6447"
        y1="70.3518"
        x2="151.645"
        y2="171.352"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0.513967" stopColor="currentColor" />
        <stop offset="1" stopColor="hsl(var(--background))" />
      </linearGradient>
      <clipPath id="clip0_4_2_next">
        <rect width="200" height="200" fill="white" />
      </clipPath>
    </defs>
  </svg>
);


export const FirebaseIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M51.5271 110.185C40.0133 90.0362 56.5644 65.5693 56.5644 65.5693C56.5644 65.5693 66.3061 54.1545 73.8352 48.2985C93.2648 33.1866 119.171 8 119.171 8C119.171 8 136.917 18.7942 133.563 46.1396C131.599 62.1585 109.816 79.9616 109.816 79.9616C109.816 79.9616 91.9526 90.3571 86.7883 101.55C82.4067 111.047 83.9098 128.176 83.9098 128.176C83.9098 128.176 61.4279 127.512 51.5271 110.185Z"
      stroke="currentColor"
      strokeWidth="11"
    />
    <path
      d="M49.3683 104.428C53.686 123.138 74.5549 128.176 81.0314 128.176C90.3732 128.176 97.2279 125.672 104.5 119.5C117.221 108.703 131 101.5 131 101.5C131 101.5 150.5 85.5 138 77.5C134.813 75.4604 109.096 80.6811 109.096 80.6811C109.096 80.6811 103.339 87.1577 75.7858 84.7836C65.3658 83.8857 56 68.5 56 68.5C56 68.5 44.8811 84.9839 49.3683 104.428Z"
      stroke="currentColor"
      strokeWidth="11"
    />
    <path
      d="M164.507 92.195C178.338 110.83 158.452 133.933 158.452 133.933C158.452 133.933 148.71 145.348 141.181 151.204C121.752 166.315 95.8455 191.502 95.8455 191.502C95.8455 191.502 78.0993 180.708 81.4532 153.362C84.4541 128.895 106.218 118.101 106.218 118.101C106.218 118.101 120.514 107.611 130.685 99.3912C152.571 81.704 137.881 77.0831 137.881 77.0831C137.881 77.0831 153.291 77.0831 164.507 92.195Z"
      stroke="currentColor"
      strokeWidth="11"
    />
  </svg>
);

export const FigmaIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg width="172" height="247" viewBox="0 0 172 247" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <g>
      <path d="M164 46.5C164 67.763 146.763 85 125.5 85L86 85L86 8.0001L125.5 8.0001C146.763 8.0001 164 25.2371 164 46.5V46.5Z" stroke="currentColor" strokeWidth="15.081">
      </path>
      <path d="M8 46.5C8 67.763 25.237 85 46.5 85L86 85L86 8.0001L46.5 8.0001C25.237 8.0001 8 25.2371 8 46.5V46.5Z" stroke="currentColor" strokeWidth="15.081">
      </path>
      <path d="M8 123.501C8 144.764 25.237 162.001 46.5 162.001H86L86 85.0011L46.5 85.0011C25.237 85.0011 8 102.238 8 123.501V123.501Z" stroke="currentColor" strokeWidth="15.081">
      </path>
      <path d="M8 200.5C8 221.763 25.4854 239 46.7484 239V239C68.2875 239 86 221.539 86 200L86 162H46.5C25.237 162 8 179.237 8 200.5V200.5Z" stroke="currentColor" strokeWidth="15.081">
      </path>
      <path d="M86 123.501C86 144.764 103.237 162.001 124.5 162.001H125.5C146.763 162.001 164 144.764 164 123.501V123.501C164 102.238 146.763 85.0011 125.5 85.0011H124.5C103.237 85.0011 86 102.238 86 123.501V123.501Z" stroke="currentColor" strokeWidth="15.081">
      </path>
    </g>
  </svg>
);

export const AdobeIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg width="512" height="512" viewBox="0 0 60 60" version="1.1" xmlns="http://www.w3.org/2000/svg" {...props}>
    <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
      <g fill="currentColor">
        <path d="M37.8297763,3 L60,3 L60,56 L37.8297763,3 Z M22.1972229,3 L0,3 L0,56 L22.1972229,3 Z M30.0077141,22.5281464 L44.1437388,56 L34.8791463,56 L30.6479815,45.3373924 L20.3034199,45.3373924 L30.0077141,22.5281464 Z">
        </path>
      </g>
    </g>
  </svg>
);
