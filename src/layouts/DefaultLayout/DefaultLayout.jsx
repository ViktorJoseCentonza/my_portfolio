import FooterUi from "@/components/Footer/Footer";
import Header from "@/components/Header/Header";
import MainWrapper from "@/components/Main/MainWrapper";
import { Outlet } from "react-router-dom";
import style from "./DefaultLayout.module.css";
export default function DefaultLayout() {
    return (
        <div className={style.layout}>
            <Header />
            <MainWrapper>
                <Outlet />
            </MainWrapper>
            <FooterUi />
        </div>
    );
}

