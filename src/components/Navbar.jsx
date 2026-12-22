import { Link, useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import { appShell, divider, navLinkClass, shellContainer } from '../utils/styles';

function Navbar() {
  const location = useLocation();
  const containerClass = shellContainer(location.pathname);

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const navLinks = [
    { to: '/', label: 'Home' },
    // { to: '/blogs', label: 'Blogs' },
     { to: '/experience', label: 'Experience' },
     { to: '/contact', label: 'Contact' },
    // { to: '/about', label: 'About' },
  ];

  return (
    <nav className={`pt-6 ${appShell}`}>
      <div className={`${containerClass} flex flex-wrap items-center justify-between gap-x-6 gap-y-3`}>
        <ul className="flex flex-wrap items-center gap-5 list-none p-0 m-0">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <Link to={to} className={navLinkClass(isActive(to))}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <ThemeToggle />
      </div>
      <hr className={`mt-3 ${divider} ${containerClass}`} />
    </nav>
  );
}

export default Navbar;
