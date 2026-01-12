
export const NotFoundPage: React.FC = () => {
  return (
<div className="h-screen flex flex-col justify-center items-center bg-gray-100">
    <h1 className="text-2xl font-bold">404 Page Not found</h1>
    <p className="mt-4 text-gray-600">The page you are looking for does not exist.</p>
    <button className="mt-6 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600" onClick={() => window.location.href = '/'}>
      Go to Home
    </button>
    </div>)

}

