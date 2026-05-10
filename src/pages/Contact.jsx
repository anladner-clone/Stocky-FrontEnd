import NavBar from "@components/NavBar"
import Footer from "@components/Footer"
import Hero from "@components/contact/Hero"
import Main from "@components/contact/Main"

const Contact = () => {
    return (
        <>
        <NavBar page="contact"/>
        <main className="min-h-screen">
            <Hero />
            <Main />
        </main>
        <Footer />
        </>
    )
}

export default Contact