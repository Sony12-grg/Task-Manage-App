import { BrowserRouter } from "react-router-dom";
import { Routes } from "react-router-dom";
import { Route } from "react-router-dom";
import RootLayout from "./Layouts/RootLayout.tsx";
import Home from "./pages/Home.tsx";
export default function App() {
  return <>
    <BrowserRouter>
     <Routes>
       <Route path="/" element={<RootLayout/>}>
         <Route index element={<Home/>}/>
       </Route>
     </Routes>
    </BrowserRouter>
  </>;
}
