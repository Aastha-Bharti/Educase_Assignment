

const BtnPrimary = ({
  children,
  className,
  disabled,
  type = "button",
}: {
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit";
}) => {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`
        w-full px-6 py-2 rounded-md font-Rubik font-medium text-[16px] text-white
        transition-all duration-200
        ${
          disabled
            ? "bg-[#CBCBCB] cursor-not-allowed"
            : "bg-[#6C25FF] hover:bg-[#5a1fe0] cursor-pointer"
        }
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default BtnPrimary;
