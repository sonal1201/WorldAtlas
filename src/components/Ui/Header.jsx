import { NavLink } from "react-router-dom";
import { PiGlobeStandFill } from "react-icons/pi";
import { HiMenu } from "react-icons/hi";

export const Header = () => {
  const navbar = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Country", path: "/country" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="bg-slate-900 text-white py-5 rounded-3xl">
      <div className="container w-screen mx-auto flex justify-between items-center px-10">
        {/* logo */}
        <div className="flex flex-row items-center gap-1">
          <PiGlobeStandFill className="text-5xl" />
          <h1 className="text-3xl font-bold ">WorldAtlas</h1>
        </div>

        {/* navbar */}
        <nav className="hidden md:block">
          <ul className="flex gap-6">
            {navbar.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className="hover:bg-white/20 font-semibold rounded-2xl py-3 px-4 transition-all duration-300"
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
            {/* mobileViewMenu */}
         <button className="md:hidden text-3xl hover:bg-white/20 py-3 px-3 rounded-4xl transition-all duration-300">
          <HiMenu />
        </button>
      </div>
    </header>
  );
};
