import { IonHeader, IonToolbar } from "@ionic/react";
import { useHistory } from "react-router-dom";
import { Search, ShoppingCart } from "lucide-react";

const Header: React.FC = () => {

  const history = useHistory();

  return (
    <IonHeader>
      <IonToolbar className="bg-white shadow-md px-4">
        <div className="flex items-center mx-[190px]">

          <img src="/logo.png" alt="Logo" className="w-[35px] h-[35px] rounded-full" />          

          <h1 className="text-[#FFFFFF] text-xl font-bold text-gray-800 cursor-pointer ml-[20px]">
            CG
          </h1>

          <ul className="text-[#FFFFFF] flex items-center list-none gap-[30px] ml-[30px] cursor-pointer">
            <li>Store</li>
            <li>Wishlist</li>
            <li onClick={() => history.push("/support")}>
            Support
            </li>
          </ul>

          <div className="flex items-center gap-[30px] ml-auto">

            <Search className="text-[#FFFFFF] w-5 h-5 cursor-pointer text-gray-700 hover:text-black" />
            <ShoppingCart className="text-[#FFFFFF] w-5 h-5 cursor-pointer text-gray-700 hover:text-black" />

            {/* 🔥 Navegación */}
            <button
              onClick={() => history.push("/login")}
              className="bg-transparent text-black hover:bg-[#9C9C9C] rounded-[4px] px-4 py-2 font-medium px-[15px] py-[9px] "
            >
              Sign In
            </button>

            <button
              onClick={() => history.push("/register")}
              className="bg-[#000000] text-white hover:bg-[#9C9C9C] rounded-[4px] px-4 py-2 font-medium px-[15px] py-[9px]"
            >
              Sign Up
            </button>

          </div>
        </div>
      </IonToolbar>
    </IonHeader>
  );
};

export default Header;