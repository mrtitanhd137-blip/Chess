import { IonContent, IonModal } from "@ionic/react";
import { useState } from "react";
import Header from "../../components/Header";
import CarouselJuegos from "../../components/CarouselJuegos";

const Home: React.FC = () => {

  const [authMode, setAuthMode] = useState<"login" | "register" | null>(null);

  return (
  <>
    <IonContent fullscreen className="bg-white">

      <div className="fixed top-0 left-0 w-full z-[9999]">
        <Header
        />
      </div>

      <div
        className="absolute top-0 left-0 w-full h-[50vh] bg-cover bg-center"
        style={{ backgroundImage: "url('/FondoInicio.png')" }}
      />

      <div className="relative z-10 pt-[50vh] px-4">
        <h1 className="text-black text-3xl mt-4 ml-[190px] font-bold">
          HIGHLIGHTS
        </h1>
        <div className="ml-[190px] mb-[30px] w-[1207px] h-[5px] bg-[#000000] border border-red-500">
        </div>

        <CarouselJuegos />
      </div>

    </IonContent>

    {/* 🔥 EL MODAL VA FUERA */}
    <IonModal
      isOpen={authMode !== null}
      onDidDismiss={() => setAuthMode(null)}
    >
      <IonContent className="ion-padding">
        <div className="w-full max-w-md mx-auto mt-20 bg-white p-6 rounded-2xl shadow-xl">

          {authMode === "login" && (
            <>
              <h2 className="text-2xl font-bold text-center mb-6">
                Sign In
              </h2>

              <form className="flex flex-col gap-4">
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full p-3 border rounded-lg"
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full p-3 border rounded-lg"
                />

                <button className="bg-black text-white py-2 rounded-lg">
                  Login
                </button>
              </form>
            </>
          )}

          {authMode === "register" && (
            <>
              <h2 className="text-2xl font-bold text-center mb-6">
                Sign Up
              </h2>

              <form className="flex flex-col gap-4">
                <input
                  type="text"
                  placeholder="Username"
                  className="w-full p-3 border rounded-lg"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full p-3 border rounded-lg"
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full p-3 border rounded-lg"
                />

                <button className="bg-black text-white py-2 rounded-lg">
                  Register
                </button>
              </form>
            </>
          )}

        </div>
      </IonContent>
    </IonModal>
  </>
);
};

export default Home;
