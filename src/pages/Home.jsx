import React, { useContext } from "react"; // 1. useContext-ni import qilish
import { ThemeContext } from "../contexts/ThemeContext"; // 2. O'zingizning Context faylingiz yo'li

const Home = () => {
  // 3. Mana shu qatorni komponent ichiga qo'shing (Xatolikni yo'qotadi)
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className={`flex justify-center pt-50 h-screen w-screen transition-colors duration-300 ${
        theme === "light"
          ? "bg-white text-gray-950"
          : "bg-zinc-950 text-zinc-50"
      }`}
    >
      {/* Sahifa ichidagi qolgan kodlaringiz... */}
      <h1>Home page</h1>
    </div>
  );
};

export default Home;
