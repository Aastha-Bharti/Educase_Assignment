type BtnSecondaryProps = {
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
};

const BtnSecondary = ({
  children,
  className = "",
  type = "button",
  disabled = false,
}: BtnSecondaryProps) => {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`w-full px-7 py-2 rounded-md font-medium text-[16px] font-Rubik text-center transition-colors duration-200 cursor-pointer
        ${disabled
          ? "bg-[#CBCBCB] cursor-not-allowed text-white font-medium text-[16px]"
          : "bg-[#6C25FF4B] hover:bg-[#6C25FF66] text-black font-medium text-[16px]"}
        ${className}`}
    >
      {children}
    </button>
  );
};

export default BtnSecondary;
