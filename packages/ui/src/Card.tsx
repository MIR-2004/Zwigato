import React from 'react';

interface CardProps {
  image: string;
  title: string;
  description: string;
  price?: number;
  rating?: number;
  tags?: string[];
  actionText?: string;
  onAction?: (e: React.MouseEvent) => void;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  image,
  title,
  description,
  price,
  rating,
  tags = [],
  actionText,
  onAction,
  onClick
}) => {
  return (
    <div 
      className="group bg-surface-medium rounded-2xl overflow-hidden border border-white/5 transition-all duration-400 ease-out cursor-pointer flex flex-col relative h-full hover:translate-y-[-6px] hover:scale-[1.02] hover:border-primary/20 hover:shadow-[0_16px_40px_rgba(255,107,53,0.15)]"
      onClick={onClick}
    >
      <div className="h-[200px] relative overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-600 ease-out group-hover:scale-106" 
        />
        {price !== undefined && (
          <div className="absolute top-4 right-4 bg-[#131313]/70 backdrop-blur-md border border-white/15 text-primary-dim py-1.5 px-3 rounded-full font-sans text-xs font-bold shadow-[0_4px_10px_rgba(0,0,0,0.3)]">
            ${price.toFixed(2)}
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-display text-lg font-semibold text-on-surface m-0">{title}</h3>
          {rating !== undefined && (
            <div className="flex items-center gap-1 text-xs font-bold text-primary-dim">
              <span className="text-primary">★</span>
              <span>{rating.toFixed(1)}</span>
            </div>
          )}
        </div>
        <p className="font-sans text-sm leading-relaxed text-on-surface-variant m-0 mb-4 flex-grow">{description}</p>
        
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map((tag) => {
              const isOrganic = tag.toLowerCase() === 'organic' || tag.toLowerCase() === 'vegan';
              const isChefSpecial = tag.toLowerCase() === 'chef special' || tag.toLowerCase() === 'chef-special';
              
              const tagStyle = isOrganic
                ? "bg-tertiary/15 text-tertiary-dim border border-tertiary/20"
                : isChefSpecial
                ? "bg-primary/15 text-primary-dim border border-primary/20"
                : "bg-surface-high text-on-surface-variant";

              return (
                <span key={tag} className={`font-sans text-[11px] font-semibold py-1 px-2 rounded-full ${tagStyle}`}>
                  {tag}
                </span>
              );
            })}
          </div>
        )}

        {actionText && onAction && (
          <button 
            className="bg-transparent border border-primary text-primary font-sans text-xs font-semibold py-2 px-4 rounded-md cursor-pointer transition-colors duration-300 w-full hover:bg-primary hover:text-on-surface"
            onClick={(e) => {
              e.stopPropagation();
              onAction(e);
            }}
          >
            {actionText}
          </button>
        )}
      </div>
    </div>
  );
};
