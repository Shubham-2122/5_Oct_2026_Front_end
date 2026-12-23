import React from "react";
import UserData from "./Effect/UserData";
import UserAxios from "./Effect/UserAxios";
import MainContext from "./context/MainContext";
import Lifecycle from "./Lifecycle/Lifecycle";
import Refdata from "./Hooks/Refdata";
import DemoData from "./Hooks/DemoData";
import BoostramNavbar from "./Boostrapdata/BoostramNavbar";
import ReactBoot from "./Boostrapdata/ReactBoot";
import Footer from "./Boostrapdata/Footer";
import LoginPage from "./Boostrapdata/LoginPage";
// import Formobj from "./formhandling/Formobj";
// import DemoEffect from "./Effect/DemoEffect";
// import MainProps from "./Props/MainProps";
// import MainState from "./State/MainState";
// import FormData from "./formhandling/FormData";
// import ClassCompo from "./component/ClassCompo";
// import FuncCompo from "./component/FuncCompo";
// import Css from "./Css/Css";
// import Hello from "./jsx/Hello";

function App() {
  return (
    <div>
      {/* <h1>Hello Applicaion</h1> */}

      {/* Compoenent */}
      {/* <ClassCompo /> */}
      {/* <FuncCompo /> */}

      {/* css */}
      {/* <Css /> */}

      {/* Jsx  */}
      {/* <Hello /> */}

      {/* Props */}
      {/* <MainProps /> */}

      {/* state */}
      {/* <MainState /> */}

      {/* form handling */}
    {/* <FormData /> */}

      {/* <Formobj /> */}


        {/* <DemoEffect /> */}
        {/* <UserData /> */}
        {/* <UserAxios /> */}
        {/* <MainContext /> */}

        {/* <Lifecycle /> */}
        {/* <Refdata /> */}
        {/* <DemoData /> */}

        {/* boostrap framwork */}
        {/* <BoostramNavbar /> */}
        <ReactBoot />
        <LoginPage />
        <Footer />

    </div>
  )
}

export default App