import { useLocation, useNavigate } from "react-router-dom";
import { routeConfig } from "../../routes/routeConfig";

const DEFAULT_CONFIG = {
  title: "App",
  hideHeader: false,
  showBack: false,
};

const MainLayout = ({ children }: { children: React.ReactNode }) => {
    const location = useLocation();
  const navigate = useNavigate();
 const config = {
    ...DEFAULT_CONFIG,
    ...(routeConfig[location.pathname] ?? {}),
  };
  
  if (config?.hideHeader) {
    return <>{children}</>;
  }

  
  return (
    <div className="min-h-screen flex flex-col ">
      <header className="h-16 bg-gray-800 text-white flex items-center px-6">
          {config?.showBack && (
          <button onClick={() => navigate(-1)}>←</button>
        )}
        {config?.title ?? "App"}
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="h-12 bg-gray-900 text-white flex items-center justify-center">
        © 2026 My App
      </footer>
    </div>
  );
};

export default MainLayout;
