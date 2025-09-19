import Image from 'next/image'

type ButtonProps = {
  type: "button" | "submit";
  title: string;
  icon?: string;
  variant: "btn-dark-green" | "btn_white" | "btn_green";
  full?: boolean;
};

const Button = ({ type, title, icon,full, variant }: ButtonProps) => {
  return (
    <button
      className={`flex items-center justify-center gap-3 rounded-full border-0 ${variant} ${full && 'w-full'}`}
      type={type}
    >
      {icon && <Image src={icon} alt={title} width={24} height={24} />}
      <span className="font-bold whitespace-nowrap text-base hover:cursor-pointer">{title}</span>
    </button>
  );
};

export default Button;
