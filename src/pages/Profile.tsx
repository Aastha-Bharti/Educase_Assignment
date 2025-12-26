import { useLocation } from "react-router-dom";

const Profile = () => {
  const location = useLocation();
  const user = location.state || {
    fullName: "Marry Doe",
    email: "Marry@gmail.com",
  };

  const userFullName = location.state?.fullName || location.state?.email.split("@")[0];

  return (
    <div className="flex justify-center items-center">
      <div className="relative w-[375px] h-[812px] bg-[#F7F8F9] border border-[#00000007] max-h-screen">
        
        <div className="px-5 py-5 bg-[#FFFFFF] border border-[#00000007]">
          <h2 className="text-[18px] font-regular  text-[#1D2226] leading-[21px]">
            Account Settings
          </h2>
        </div>

        <div className="px-5 py-6 bg-[#F7F8F9] border-b border-dashed border-[#CBCBCB]">
          <div className="flex items-start gap-4">
            
            <div className="relative">
              <img
                src="/public/assets/img.png"
                alt="Profile"
                className="w-16 h-16 rounded-full object-cover"
              />
              <span className="absolute bottom-0 right-0 w-5 h-5 bg-[#6C25FF] rounded-full flex items-center justify-center">
                <img src="/assets/camera.svg" alt="upload" className="size-6" />
              </span>
            </div>

            
            <div>
              <h3 className="font-medium text-[#1D2226] text-[15px]">
                {userFullName}
              </h3>
              <p className="text-[14px] font-regular text-[#1D2226]">
                {user.email}
              </p>
            </div>
          </div>

          <p className="mt-5 text-[14px] font-regular text-[#1D2226] leading-[22px]">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
            Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
            Erat, Sed Diam.
          </p>
        </div>
        <div className="w-full p-4 border-[#CBCBCB] border-t border-dashed absolute bottom-0 "></div>
      </div>
    </div>
  );
};

export default Profile;
