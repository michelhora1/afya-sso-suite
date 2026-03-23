import { Sparkles } from "lucide-react";

export default function LoginButton() {
  return (
    <a href="/login" className="text-gray-300 hover:text-white text-lg lg:text-base">
      <div className="inline-flex items-center space-x-2 px-3 sm:px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full animate-in slide-in-from-bottom duration-700">
         <Sparkles className="w-4 h-4 text-blue-400" />
        <span className="text-sm sm:text-base text-white">Login</span>
      </div>
    </a>
  );
}

