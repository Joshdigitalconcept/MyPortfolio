import type { SVGProps } from 'react';

export function FlutterIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M14.314 0L6.039 8.275 11.02 13.254 22 2.275 14.314 0z" fill="#02569B" />
      <path d="M14.314 9.539l-8.275 8.274 5.063 5.063 8.274-8.274-5.062-5.063z" fill="#02569B" />
      <path d="M11.02 13.254l3.294 3.294-4.98 4.98L6.04 18.234l4.98-4.98z" fill="#0175C2" />
    </svg>
  );
}

export function KotlinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M24 24H0V0h24L12 12 24 24z" fill="#0095D5" />
      <path d="M12 12L0 24V12l12-12v12z" fill="#803585" />
      <path d="M0 0h12L0 12V0z" fill="#E44857" />
    </svg>
  );
}

export function FirebaseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M4.313 21.687l1.725-10.4L2.4 8.212l9.213-7.962L16.2 3.325l-2.925 5.063L18.45 6.1l3.338 10.163-8.85-3.6-4.55 5.738.925 3.286z" fill="#FFCA28" />
      <path d="M11.613.25L2.4 8.212l1.912 3.075 7.425-6.075L16.2 3.325 11.613.25z" fill="#FFA000" />
      <path d="M2.4 8.213l9.213 14.137.925-3.287-4.55-5.738-4.588-.037z" fill="#F57C00" />
    </svg>
  );
}
