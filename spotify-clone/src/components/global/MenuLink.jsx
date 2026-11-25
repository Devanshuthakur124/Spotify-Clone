import { Link } from "react-router"

const MenuLink = ({path, children}) => {
  return (
    <Link to={path} className="py-3 px-4 text-sm font-semibold hover:text-blue-800">
    {children}</Link>
  )
}

export default MenuLink