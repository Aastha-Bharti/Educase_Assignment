import { useNavigate } from "react-router-dom";
import { useState } from "react";
import BtnPrimary from "../components/ui/BtnPrimary";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isFormValid = email.trim() !== "" && password.trim() !== ""

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!isFormValid) return;

    console.log({ email, password });
    navigate("/profile",  { state: { email, password } });
  };

  return (
    <div className="h-screen w-full flex justify-center items-center">
    <div className="flex justify-center items-center max-h-screen bg-[#F7F8F9] max-w-100 w-[375px] h-[812px] border border-[#CBCBCB] ">
        <div className="flex flex-col items-start h-full w-full p-5">

          
            <h2 className="text-[28px] font-medium text-[#1D2226] font-Rubik leading-[36px] max-w-[60%]">Signin to your PopX account</h2>
            <span className="text-gray-500 text-[18px] font-regular tracking-normal mt-2 leading-[27px]">
              Lorem ipsum dolor sit amet,
              <br /> consectetur adipiscing elit.
            </span>
          

          <form
            className="flex flex-col w-full mt-6 gap-y-6"
            onSubmit={handleSubmit}
          >
            <div className="relative flex flex-col">
              <input
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#CBCBCB] rounded-[6px] outline-none focus:border-[#f48ac7] placeholder:text-[#919191] placeholder:font-regular placeholder:leading-[17px] placeholder:text-[14px]"
              />
              <label className="absolute -top-2.5 left-3 bg-[#F7F8F9] px-1 text-[13px] font-regular text-[#6C25FF]">
                Email Address
              </label>
            </div>

            <div className="relative flex flex-col">
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#CBCBCB] rounded-[6px] outline-none focus:border-[#f48ac7] placeholder:text-[#919191] placeholder:font-regular placeholder:leading-[17px] placeholder:text-[14px]"
              />
              <label className="absolute -top-2.5 left-3 bg-[#F7F8F9] px-1 text-[13px] font-regular text-[#6C25FF]">
                Password
              </label>
            </div>

            <div>
            <BtnPrimary type="submit" disabled={!isFormValid}>
              Login
            </BtnPrimary>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
