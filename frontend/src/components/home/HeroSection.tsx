import { Link } from 'react-router-dom';
import { MaterialIcon } from '../common/MaterialIcon';

const HERO_IMAGE = {
  url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzDp7lMsZdtHosTc4qlD1sEgOP3yQHRNdcD8EKEkekn_Kx49GhhQq3dF8aDg7sS_K7SvfDJITSDjK1-O9ZEaEeI81GZwyG2I-0zouIO00aHrFMHI94x1t3rrMoWdyysrgNNEmaZ075jN6WnH-LART07iqvHfSOhbydObqY_svGBM6gOdZFUfY1pcBcS_b8mHxQV2-oRuSpit6-sO_AcoVg7wYgCb3Lbah2W_AVE-P4tAj0QpEVuX0AmA',
  alt: 'A modern, bright workspace with a laptop showing code, a coffee cup, and a notebook, lit by natural daylight.',
};

const AVATAR_STACK = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA3bLQbE2sU40rJ06Rro-y9oIC8zLKhqgX18reV8zSH5V-wFHbgpEdpitFg5hMRut2ZfjdccIvVwO7AY-WVING45i7FDpsanJDCLnuz6CznEOVwslcqZhJ6wXUuKkpHZVT1cCtQGYx_vBm5cHMBdoKzLvzLaF0lhc_gPNoDenBc__gFKHrqly_PG5JluEe3xHFlmxSKb9OKIFMZkj2-PHQhmdb3cmtGITYZDkkdV_qKatqGaHhSvatllw',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCm2dA-nilTFhmPYwkPcALTZBl-Cf21mQ254rn_oR17RFng5vubmCNLEpJrixg6-ZEQAayalvwhXKwNLpbcylfcUH4rF7ut0pcWSpEu8wwv0rsaqVq7ihADcXnC6mjc4HwfmFxgYfi6R6PE9UJqwDUx-0iuwJeXOVDQ09c8cKwrKO7_Qmt7moTsOLBCOHL56WB5HLIR8YXqA9I3Ri3V2H2vnX7gjoV28gaBM7PxobrIDgDAyWQqp4o0dg',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAAMS71cRXQoZj54ESTNmNfT5O5Pbmvu_cETE-pWmA_qLPkYqcF1IUaf68yqIDZ-iRUjn0MmLQeCBh3IVCCcB_jwgN4XdDaK3E1zK_pznKqIVzsZRe8QNoyXwZEy6kB92ghn78LdqdsKzSaSnpNUSbxba5gfKBfSf3fU_6TihidHdymRqfnwvHdWdsfF9wQa2_1VOl42lO0-OS9U5bKYcgw6jv9mbIXp3NOaqIrKqCWaZg5oM7e2f2adQ',
];

export function HeroSection() {
  return (
    <section className="flex flex-col md:flex-row items-center gap-12 mb-32">
      <div className="flex-1 space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container-high rounded-full border border-outline-variant text-primary font-label-sm text-label-sm">
          <span className="w-2 h-2 rounded-full bg-secondary-container" />
          Now over 10,000+ active mentors
        </div>

        <h1 className="font-display-lg text-display-lg text-on-surface">
          Master any skill, <span className="text-primary block">teach what you love.</span>
        </h1>

        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg">
          Join a community driven ecosystem where knowledge flows freely. Learn from industry experts, or monetize
          your own expertise through personalized 1-on-1 sessions.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <Link
            to="/auth"
            className="h-[44px] px-8 bg-primary text-on-primary font-label-md text-label-md rounded-lg hover:bg-surface-tint transition-colors shadow-sm flex items-center justify-center gap-2"
          >
            Get Started
            <MaterialIcon icon="arrow_forward" className="text-sm" />
          </Link>
          <Link
            to="/explore"
            className="h-[44px] px-8 bg-surface-container-lowest text-primary border border-outline-variant font-label-md text-label-md rounded-lg hover:border-primary hover:text-primary transition-colors shadow-sm flex items-center justify-center"
          >
            Explore Skills
          </Link>
        </div>

        <div className="flex items-center gap-4 pt-8 border-t border-outline-variant">
          <div className="flex -space-x-3">
            {AVATAR_STACK.map((url, index) => (
              <img
                key={url}
                className="w-10 h-10 rounded-full border-2 border-surface-container-lowest object-cover"
                style={{ zIndex: AVATAR_STACK.length - index }}
                alt="Mentor avatar"
                src={url}
              />
            ))}
          </div>
          <div className="font-body-sm text-body-sm text-on-surface-variant">
            <span className="font-semibold text-on-surface">4.9/5</span> average session rating.
          </div>
        </div>
      </div>

      <div className="flex-1 relative w-full h-[500px] rounded-xl overflow-hidden border border-outline-variant shadow-lg">
        <div className="absolute inset-0 bg-surface-container-highest opacity-50 z-0" />
        <img className="w-full h-full object-cover relative z-10" alt={HERO_IMAGE.alt} src={HERO_IMAGE.url} />

        <div className="absolute top-8 left-8 z-20 glass-card p-4 rounded-xl shadow-lg flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
            <MaterialIcon icon="code" />
          </div>
          <div>
            <p className="font-label-sm text-label-sm text-on-surface-variant uppercase">Mentorship</p>
            <p className="font-body-md text-body-md font-semibold">React Adv.</p>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 z-20 glass-card p-4 rounded-xl shadow-lg flex flex-col gap-2">
          <p className="font-label-sm text-label-sm text-on-surface-variant">Upcoming Session</p>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-secondary animate-ping" />
            <p className="font-body-sm text-body-sm font-semibold">In 15 mins</p>
          </div>
        </div>
      </div>
    </section>
  );
}