
import ContactWidget from "./components/ContactWidget";
import Footer from "./components/Footer";
import Navbar from "./components/navbar/Navbar";

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <main className="min-h-screen flex flex-col">
                <Navbar />
                {children}
                <ContactWidget/>
                <Footer />
            </main>
        </>
    );
}