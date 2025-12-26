import { useState } from "react";
import BtnPrimary from "../ui/BtnPrimary";

type SignUpFormProps = {
  onSubmit: (data: Record<string, string>) => void;
};

const SignUpForm = ({ onSubmit }: SignUpFormProps) => {
  const [form, setForm] = useState({
    fullName: "Mary Doe",
    phone: "Mary Doe",
    email: "Mary Doe",
    password: "Mary Doe",
    companyName: "Mary Doe",
    agency: "Yes",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const isFormValid =
    form.fullName &&
    form.phone &&
    form.email &&
    form.password &&
    form.agency;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="flex h-full flex-col justify-between">
     <div>
       <h2 className="text-[28px] font-medium text-[#1D2226] font-Rubik leading-[36px] max-w-[60%] mb-8">
        Create your PopX account
      </h2>

      <div className="flex flex-col gap-y-6">
        <div className="relative ">
          <input
            type="text"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            className="w-full px-3 py-2 text-sm border border-[#CBCBCB] rounded-[6px] outline-none focus:border-[#f48ac7]"
          />
          <label className="absolute -top-2.5 left-3 bg-[#F7F8F9] px-1 text-[13px] font-regular text-[#6C25FF]">
            Full Name<span className="text-[#DD4A3D]">*</span>
          </label>
        </div>


        <div className="relative">
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
            className="w-full px-3 py-2 text-sm border border-[#CBCBCB] rounded-[6px] outline-none focus:border-[#f48ac7] placeholder:text-[#919191] placeholder:font-regular placeholder:leading-[17px] placeholder:text-[14px]"
          />
          <label className="absolute -top-2.5 left-3 bg-[#F7F8F9] px-1 text-[13px] font-regular text-[#6C25FF]">
            Phone Number<span className="text-[#DD4A3D]">*</span>
          </label>
        </div>

        <div className="relative ">
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email address"
            className="w-full px-3 py-2 text-sm border border-[#CBCBCB] rounded-[6px] outline-none focus:border-[#f48ac7] placeholder:text-[#919191] placeholder:font-regular placeholder:leading-[17px] placeholder:text-[14px]"
          />
          <label className="absolute -top-2.5 left-3 bg-[#F7F8F9] px-1 text-[13px] font-regular text-[#6C25FF]">
            Email Address<span className="text-[#DD4A3D]">*</span>
          </label>
        </div>

        <div className="relative ">
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter your password"
            className="w-full px-3 py-2 text-sm border border-[#CBCBCB] rounded-[6px] outline-none focus:border-[#f48ac7] placeholder:text-[#919191] placeholder:font-regular placeholder:leading-[17px] placeholder:text-[14px]"
          />
          <label className="absolute -top-2.5 left-3 bg-[#F7F8F9] px-1 text-[13px] font-regular text-[#6C25FF]">
            Password<span className="text-[#DD4A3D]">*</span>
          </label>
        </div>

        <div className="relative ">
          <input
            type="text"
            name="companyName"
            value={form.companyName}
            onChange={handleChange}
            placeholder="Enter your company name"
            className="w-full px-3 py-2 text-sm border border-[#CBCBCB] rounded-[6px] outline-none focus:border-[#f48ac7] placeholder:text-[#919191] placeholder:font-regular placeholder:leading-[17px] placeholder:text-[14px]"
          />
          <label className="absolute -top-2.5 left-3 bg-[#F7F8F9] px-1 text-[13px] font-regular text-[#6C25FF]">
            Company Name
          </label>
        </div>

        <div className="">
          <p className="text-[13px] font-regular mb-1 leading-[17px] text-[#1D2226]">Are you an Agency? <span className="text-[#DD4A3D]">*</span></p>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-[14px] font-regular cursor-pointer">
              <input
                type="radio"
                name="agency"
                value="Yes"
                checked={form.agency === "Yes"}
                onChange={handleChange}
                className="scale-125 accent-[#6C25FF]"
              />
              Yes
            </label>

            <label className="flex items-center gap-2 text-[14px] font-regular cursor-pointer">
              <input
                type="radio"
                name="agency"
                value="No"
                checked={form.agency === "No"}
                onChange={handleChange}
                className="scale-125 accent-[#6C25FF]"
              />
              No
            </label>
          </div>
        </div>
      </div>
     </div>


      <div className="">
        <BtnPrimary
          type="submit"
          disabled={!isFormValid}
          className={!isFormValid ? "opacity-50 cursor-not-allowed" : ""}
        >
          Create Account
        </BtnPrimary>
      </div>
    </form>
  );
};

export default SignUpForm;
