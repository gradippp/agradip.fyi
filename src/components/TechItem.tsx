import React from "react";

interface TechItemProps {
  name: string;
  icon: React.ElementType;
  size?: number;
}

const TechItem: React.FC<TechItemProps> = ({ name, icon: Icon, size = 18 }) => {
  return (
    <div className="group flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 transition-colors duration-300 hover:border-white/20 hover:bg-white/10 cursor-default shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
      {/* Light chip behind the icon so dark brand logos (Bash, MySQL, Nginx...) stay visible */}
      <span className="flex items-center justify-center w-7 h-7 rounded-full bg-zinc-200/90 shadow-inner">
        <Icon size={size} className="transition-transform duration-300 group-hover:scale-110" />
      </span>
      <span className="text-sm font-medium tracking-tight text-zinc-300 group-hover:text-zinc-100 transition-colors">
        {name}
      </span>
    </div>
  );
};

export default TechItem;
