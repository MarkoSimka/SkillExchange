import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="bg-surface text-on-surface font-body-md antialiased min-h-screen flex flex-col items-center justify-center gap-4 px-margin-mobile text-center">
      <p className="font-label-md text-label-md text-primary uppercase tracking-wider">404</p>
      <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
        Page not found
      </h1>
      <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
        Oops! We can't seem to find the page you are looking for. It might have been moved or deleted. Let's get you back on track.
      </p>
      <Link
        to="/"
        className="bg-primary text-on-primary h-[44px] px-6 rounded-lg font-label-md text-label-md hover:bg-primary-fixed-dim hover:text-on-primary-fixed transition-colors flex items-center gap-2 shadow-sm mt-2"
      >
        Back to home page
      </Link>
    </div>
  );
}
