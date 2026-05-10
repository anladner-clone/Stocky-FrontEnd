import { useState } from "react";

import SideBar from "@components/dashboard/SideBar";
import TopBar from "@components/dashboard/TopBar";
import ContentDashboard from "@components/dashboard/ContentDashboard";

const Dashboard = () => {
    const [active, setActive] = useState("dashboard");

    return (
        <>
            <SideBar handleChange={setActive} active={active}/>
            <main className="md:ml-64 min-h-screen">
                <TopBar />
                {
                    active === "dashboard" && <ContentDashboard />
                }
            </main>
        </>
    )
}

export default Dashboard;