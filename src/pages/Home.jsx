import NavBar from "@components/NavBar"
import Footer from "@components/Footer"
import Hero from "@components/home/Hero"
import Stats from "@components/home/Stats"
import BranchManagement from "@components/home/BranchManagement"
import Banner from "@components/home/Banner"

const Home = () => {
    return (
        <>
            <NavBar />
            <main className="pt-16">
                <Hero />
                <Stats />
                <BranchManagement />
                <Banner />
            </main>
            <Footer />
        </>
    )
}

export default Home