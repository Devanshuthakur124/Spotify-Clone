import Container from "./Container";
import MenuLink from "./MenuLink";
import { auth } from "../../firebase/firebase";
import { signOut } from "firebase/auth";
import { useContext } from "react";
import AuthContext from "../../context/AuthContext";

const Navbar = () => {
  const { user } = useContext(AuthContext);

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <div className="bg-blue-200">
      <Container>
        <div className="flex justify-between items-center py-2">
          <div>Spotify-Clone</div>
          <div className="flex items-center">
            <MenuLink path="/home">HOME</MenuLink>
            <MenuLink path="/about">ABOUT</MenuLink>
            {!user?.uid ? (
              <>
                <MenuLink path="/signup">SIGN UP</MenuLink>
                <MenuLink path="/signin">SIGN IN</MenuLink>
              </>
            ) : (
              <button
                onClick={logout}
                className="py-3 px-4 text-sm font-semibold hover:text-blue-800 cursor-pointer"
              >
                LOGOUT
              </button>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Navbar;