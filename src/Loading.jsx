import { Heart } from "lucide-react";

export function Loading() {
    return (
        <div className="fixed inset-0 bg-blue-900 z-[9999] flex flex-col items-center justify-center text-white">
            <div className="relative flex items-center justify-center">
                {/* Outer Pulsing Glow */}
                <div className="absolute w-24 h-24 rounded-full bg-blue-500/20 animate-ping"></div>
                {/* Spinning Outer Ring */}
                <div className="w-20 h-20 rounded-full border-4 border-blue-400 border-t-transparent animate-spin"></div>
                {/* Heart Icon in Center */}
                <Heart className="absolute h-8 w-8 text-red-400 fill-current animate-pulse" />
            </div>

            <h2 className="mt-8 font-bold text-xl tracking-wider uppercase">Florence</h2>
            <p className="text-xs tracking-widest text-blue-300 uppercase mt-1">College of Nursing</p>

            {/* Loading Progress Subtext Bar */}
            <div className="w-32 h-1 bg-blue-950 rounded-full mt-4 overflow-hidden">
                <div className="w-full h-full bg-emerald-400 rounded-full origin-left scale-x-0 animate-transform duration-[2000ms] style-loader"></div>
            </div>
        </div>
    );
}