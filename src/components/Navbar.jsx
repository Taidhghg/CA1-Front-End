import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className="navbar bg-base-200 mb-4 p-4">
      <Link to='/' className="text-xl font-bold">Countries</Link>
    </div>
  );
};

export default Navbar;