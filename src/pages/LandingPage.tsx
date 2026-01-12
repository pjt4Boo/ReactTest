import { useNavigate } from "react-router-dom";

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const handleClick = (path: string) => {
    navigate(path);
  }

return ( <section className="flex items-center justify-center bg-gray-100 h-screen">
      <div className="flex flex-col items-center gap-6">
        <h1 className="text-4xl font-bold">Welcome to Our App</h1>

        <div className="flex gap-4">
          <button onClick={()=>{handleClick('login')}} className="bg-blue-500 text-white px-4 py-2 rounded">
            Login
          </button>
          <button onClick={()=>{handleClick('register')}} className="bg-red-500 text-white px-4 py-2 rounded">
            Register
          </button>
        </div>
      </div>
    </section>);


}

