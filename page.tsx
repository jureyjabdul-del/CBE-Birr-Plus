
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

/**
 * CBEBirr Plus Animated Splash Screen
 * Phase 1: Logo centered on solid purple (1.5s)
 * Phase 2: Logo glides up
 * Phase 3: Bottom text and slogan fade in
 */
export default function SplashScreen() {
  const router = useRouter();
  const [isAnimating, setIsAnimating] = useState(false);
  const [showBranding, setShowBranding] = useState(false);

  useEffect(() => {
    // 1. Check Global App Status (Maintenance Mode)
    const appStatus = localStorage.getItem('app_status');
    if (appStatus === 'closed') {
      router.push('/maintenance');
      return;
    }

    // Phase 1: Initial centering for 1.5 seconds
    const transitionTimer = setTimeout(() => {
      // Phase 2: Logo glides up
      setIsAnimating(true);
      
      // Phase 3: Fade in bottom elements shortly after logo starts moving
      setTimeout(() => setShowBranding(true), 400);
    }, 1500);

    // Final redirect after 3.5s total
    const redirectTimer = setTimeout(() => {
      router.push('/signin');
    }, 3500);

    return () => {
      clearTimeout(transitionTimer);
      clearTimeout(redirectTimer);
    };
  }, [router]);

  return (
    <div className="fixed inset-0 bg-[#7A1B7B] flex flex-col items-center justify-center overflow-hidden z-[100]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#7A1B7B] via-[#631464] to-[#4D0D4E] opacity-50" />

      {/* PHASE 1 & 2: LOGO TRANSITION */}
      <div 
        className={cn(
          "relative z-10 transition-all duration-[1200ms] ease-in-out flex flex-col items-center",
          isAnimating ? "translate-y-[-20vh] scale-75" : "translate-y-0 scale-100"
        )}
      >
        <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl flex flex-col items-center">
          <div className="flex flex-col items-center leading-none">
            <span className="text-[14px] font-black text-[#7A1B7B] ml-[-40px]">CBE</span>
            <span className="text-5xl font-black italic text-[#7A1B7B]">Birr</span>
          </div>
          <p className="text-[10px] font-bold text-[#7A1B7B] mt-2 tracking-widest Amharic">ባሉበት ሁሉ አለ!</p>
        </div>
      </div>

      {/* PHASE 3: FADE IN TEXT AND SPINNER */}
      <div 
        className={cn(
          "absolute bottom-20 left-0 right-0 flex flex-col items-center gap-2 text-white transition-all duration-1000 px-6 text-center",
          showBranding ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}
      >
        <h2 className="text-lg font-bold tracking-wide uppercase">Commercial Bank of Ethiopia</h2>
        <p className="text-xs font-medium opacity-80 italic tracking-widest">
          The Bank You Can Always Rely On!
        </p>
        
        <div className="mt-12 flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-white/40" strokeWidth={1.5} />
          <span className="text-[10px] font-bold tracking-[0.4em] text-white/30 uppercase">System Initializing</span>
        </div>
      </div>
    </div>
  );
}
