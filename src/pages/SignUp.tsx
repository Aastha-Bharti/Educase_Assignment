
import { useNavigate } from "react-router-dom";
import SignUpForm from "../components/forms/SignUpForm";

const SignUp = () => {
  const navigate = useNavigate();

  const handleFormSubmit = (data: Record<string, string>) => {
    navigate("/profile", { state: data });
  };

  return (
    <div className="h-screen w-full flex justify-center items-center">
      <div className="flex justify-center items-center max-h-screen max-w-100 w-[375px] h-[812px] ">
        <div className=" h-full flex-1 w-full bg-[#F7F8F9] border border-[#CBCBCB] p-5">
          

          <SignUpForm onSubmit={handleFormSubmit} />
        </div>
      </div>
    </div>
  );
};

export default SignUp;

