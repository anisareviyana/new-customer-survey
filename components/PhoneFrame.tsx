import React from 'react';

interface PhoneFrameProps {
  statusBarTheme?: 'light' | 'dark';
  children: React.ReactNode;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  statusBarTheme = 'dark',
  children
}) => {
  const isLightStatus = statusBarTheme === 'light';

  return (
    <div className="min-h-dvh w-full sm:bg-gradient-to-br sm:from-[#FAF2EB] sm:via-[#F3ECE6] sm:to-[#E9EFF7] sm:flex sm:items-center sm:justify-center sm:py-4 sm:px-4">
      {/* iPhone 17 Pro Max / iPhone 18 Titanium Chassis (440 x 956 logical viewport) */}
      <div className="relative mx-auto w-full sm:w-auto flex justify-center">
        {/* Physical Side Hardware Buttons (Desktop / Tablet Frame View) */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute -left-[3px] top-[134px] w-[3px] h-8 rounded-l-sm bg-gradient-to-b from-[#D5CFC6] via-[#8E887F] to-[#C8C2B9]"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block absolute -left-[3px] top-[186px] w-[3px] h-14 rounded-l-sm bg-gradient-to-b from-[#D5CFC6] via-[#8E887F] to-[#C8C2B9]"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block absolute -left-[3px] top-[254px] w-[3px] h-14 rounded-l-sm bg-gradient-to-b from-[#D5CFC6] via-[#8E887F] to-[#C8C2B9]"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block absolute -right-[3px] top-[208px] w-[3px] h-20 rounded-r-sm bg-gradient-to-b from-[#D5CFC6] via-[#8E887F] to-[#C8C2B9]"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block absolute -right-[3px] top-[350px] w-[3px] h-12 rounded-r-sm bg-gradient-to-b from-[#D5CFC6] via-[#8E887F] to-[#C8C2B9]"
        />

        {/* Titanium Outer Bezel */}
        <div
          className="
            w-full sm:w-auto
            sm:p-[3px] sm:rounded-[58px]
            sm:bg-gradient-to-b sm:from-[#DFDAD2] sm:via-[#A49E96] sm:to-[#D6D0C7]
            sm:shadow-[0_32px_70px_-16px_rgba(32,24,18,0.34),0_12px_28px_-10px_rgba(32,24,18,0.18)]
          "
        >
          {/* Ultra-Slim Black Ceramic Display Border */}
          <div className="w-full sm:w-auto sm:p-[10px] sm:rounded-[55px] sm:bg-[#0B0C0F] sm:ring-1 sm:ring-white/10">
            {/* Super Retina XDR Display Viewport (440 x 956 Pro Max Aspect) */}
            <div
              className="
                alvis-mesh-bg relative w-full h-dvh
                sm:w-[440px] sm:h-[min(956px,calc(100dvh-52px))] sm:rounded-[46px]
                overflow-hidden flex flex-col font-sans text-slate-900 selection:bg-[#FFE3CE]
                transform-gpu
              "
            >
              {/* iOS Status Bar + Dynamic Island */}
              <div
                aria-hidden="true"
                className={`absolute top-0 inset-x-0 z-40 h-[50px] px-7 flex items-center justify-between pointer-events-none select-none transition-colors duration-200 ${
                  isLightStatus ? 'text-white' : 'text-slate-900'
                }`}
              >
                <span className="text-[13px] font-semibold tracking-tight tabular-nums w-14">
                  9:41
                </span>

                {/* Dynamic Island */}
                <div className="w-[114px] h-[30px] rounded-full bg-[#090A0D] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] flex items-center justify-end pr-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#151A28] ring-1 ring-white/10" />
                </div>

                {/* Signal, Wi-Fi & Battery */}
                <div className="flex items-center justify-end gap-1.5 w-14">
                  <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor">
                    <rect x="0" y="7" width="2.5" height="4" rx="0.8" />
                    <rect x="4" y="5" width="2.5" height="6" rx="0.8" />
                    <rect x="8" y="2.5" width="2.5" height="8.5" rx="0.8" />
                    <rect x="12" y="0" width="2.5" height="11" rx="0.8" />
                  </svg>
                  <svg width="14" height="11" viewBox="0 0 16 12" fill="currentColor">
                    <path d="M8 9.6a1.35 1.35 0 1 0 0 2.7 1.35 1.35 0 0 0 0-2.7Zm-3.6-2.2a5.2 5.2 0 0 1 7.2 0l1.2-1.2a6.9 6.9 0 0 0-9.6 0l1.2 1.2Zm-2.6-2.6a8.9 8.9 0 0 1 12.4 0l1.2-1.2a10.6 10.6 0 0 0-14.8 0l1.2 1.2Z" />
                  </svg>
                  <div className="flex items-center">
                    <div
                      className={`w-[22px] h-[11px] rounded-[3.5px] border p-[1.5px] flex items-center ${
                        isLightStatus ? 'border-white/65' : 'border-slate-900/50'
                      }`}
                    >
                      <div className="w-full h-full rounded-[1.5px] bg-current" />
                    </div>
                    <div
                      className={`w-[1.5px] h-[4px] rounded-r-sm ml-[1px] ${
                        isLightStatus ? 'bg-white/65' : 'bg-slate-900/50'
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Inner Screen Content */}
              <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden">
                {children}
              </div>

              {/* iOS Home Indicator */}
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-1/2 -translate-x-1/2 z-40 w-[134px] h-[5px] rounded-full bg-slate-900/25 pointer-events-none"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
