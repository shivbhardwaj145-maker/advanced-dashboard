import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 h-screen bg-slate-900 text-white p-5">

      <h1 className="text-2xl font-bold mb-10">
        Edu Dashboard
      </h1>

      <ul className="space-y-4">

        <li>
          <Link
            to="/"
            className="block p-3 rounded hover:bg-slate-700"
          >
            Dashboard
          </Link>
        </li>

        <li>
          <Link
            to="/analytics"
            className="block p-3 rounded hover:bg-slate-700"
          >
            Analytics
          </Link>
        </li>

        <li>
          <Link
            to="/students"
            className="block p-3 rounded hover:bg-slate-700"
          >
            Students
          </Link>
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;