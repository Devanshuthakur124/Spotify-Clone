
import  Container  from "./Container"
import MenuLink from "./MenuLink"

import { auth } from "../../firebase/firebase"
import { signOut } from "firebase/auth"
import { useContext } from "react"
import AuthContext from "../../context/AuthContext"

const Navbar = () => {
  const {user} = useContext(AuthContext)
  const logout =()=>{
    signOut(auth).then(() => {
  // Sign-out successful.
}).catch((error) => {
  // An error happened.
});
  }
  return (
    <div className="bg-blue-200 ">
    <Container>
<div className="flex justify-between items-center py-2">
<div>Spotify-Clone</div>
    <div className="flex">
     <MenuLink path="/home">HOME</MenuLink>
     <MenuLink path="/about">ABOUT</MenuLink>
     {
       !user?.uid &&
     <>
        <MenuLink path="/signup">SIGN UP</MenuLink>
        <MenuLink path="/signin">SIGN IN</MenuLink>
     </>
     }
<button onClick={logout}>Logout</button>
    </div>

</div>
    </Container>
    </div>
  )
}

export default Navbar