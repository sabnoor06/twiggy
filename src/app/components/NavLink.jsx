import Link from "next/link";

const NavLink = ({ href, title }) => {
  return (
    <Link
      href={href}
      className="block py-2 pl-3 pr-4 text-slate-700 dark:text-[#ADB7BE] sm:text-lg font-medium rounded md:p-0 hover:text-primary-500 dark:hover:text-white transition-colors duration-200"
    >
      {title}
    </Link>
  );
};

export default NavLink;
