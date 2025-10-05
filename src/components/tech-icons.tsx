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
    viewBox="0 0 128 128"
    fill="currentColor"
    {...props}
  >
    <path
      d="M64 0C28.653 0 0 28.653 0 64s28.653 64 64 64 64-28.653 64-64S99.347 0 64 0zm0 122.286C31.9 122.286 5.714 96.1 5.714 64S31.9 5.714 64 5.714c32.1 0 58.286 26.186 58.286 58.286S96.1 122.286 64 122.286z"
    />
    <path
      d="M89.263 43.511h-10.68L56.36 76.496v-32.99h-8.869v47.939h10.68L80.393 54.46v32.99h8.87v-47.94z"
    />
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
