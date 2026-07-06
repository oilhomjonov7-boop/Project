import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";

const RootLayout = () => {
  return (
    <>
  <Header />
  <main className="max-w-7xl mx-auto p-4 md:p-6">
    <Outlet />
  </main>
</>
  );
};

export default RootLayout;
