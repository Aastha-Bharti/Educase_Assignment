import BtnPrimary from "../components/ui/BtnPrimary";
import BtnSecondary from "../components/ui/BtnSecondary";
import { Link } from "react-router";

const Home = () => {
  return (
    <div className="h-screen w-full flex justify-center items-center">
    <div className="flex justify-center items-center max-h-screen bg-[#F7F8F9] max-w-100 w-[375px] h-[812px] border border-[#CBCBCB] ">
      <div className="flex flex-col items-start justify-end h-full w-full p-6">
        <h2 className="text-[28px] font-medium text-[#1D2226] font-Rubik leading-[17px]">Welcome to PopX</h2>
        <span className="text-gray-500 text-[18px] font-regular tracking-normal mt-3 mb-6 leading-tight">
          Lorem ipsum dolor sit amet,
          <br /> consectetur adipiscing elit.
        </span>
        
        <Link className="w-full" to={"/signup"}>
          <BtnPrimary className="mb-2 w-full ">Create Account</BtnPrimary>
        </Link>
        
        <Link className="w-full" to={"/login"}>
            <BtnSecondary className="mb-3 ">Already Registered? Login</BtnSecondary>
        </Link>
      </div>
    </div>
    </div>
  );
};

export default Home;
