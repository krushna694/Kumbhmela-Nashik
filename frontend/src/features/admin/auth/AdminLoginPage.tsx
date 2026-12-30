import { Link } from "react-router-dom";
import { LockKeyhole } from "lucide-react";

function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-orange-100 text-orange-600">
          <LockKeyhole size={26} />
        </div>

        <h1 className="mt-6 text-center text-2xl font-bold text-gray-900">
          Administrator Login
        </h1>

        <p className="mt-3 text-center text-sm leading-6 text-gray-500">
          Administrator authentication will be connected to the Spring Boot
          backend.
        </p>

        <p className="mt-8 text-center text-sm text-gray-600">
          <Link
            to="/"
            className="font-semibold text-orange-600 hover:underline"
          >
            Return to public website
          </Link>
        </p>
      </div>
    </div>
  );
}

export default AdminLoginPage;
