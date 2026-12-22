export const LOGO_SRC = '/assets/aistudio/image_ddd93c98.png';

interface BrandMarkProps {
  variant?: 'navbar' | 'footer';
  className?: string;
}

export function BrandMark({ variant = 'navbar', className = '' }: BrandMarkProps) {
  if (variant === 'footer') {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-2xl bg-white p-1.5 shadow-sm overflow-hidden ${className}`}
      >
        <img
          src={LOGO_SRC}
          alt="InAmigos Foundation — Uniting Minds for Change"
          className="w-28 h-28 object-contain"
        />
      </div>
    );
  }

  return (
    <img
      src={LOGO_SRC}
      alt="InAmigos Foundation"
      className={`h-14 w-14 object-contain mix-blend-multiply shrink-0 ${className}`}
    />
  );
}
