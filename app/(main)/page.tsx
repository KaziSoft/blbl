import Carousel from "./components/carousel/Carousel";
import Faq from "./components/Faq";
import Products from "./components/Products";
import PromoBanner from "./components/PromoBanner";
import StatsBar from "./components/StatsBar";
import TrustedBy from "./components/TrustedBy";

export default function Home() {
    return (
        <>
            <Carousel />
            <StatsBar/>
            <Products />
            <Faq />
            <TrustedBy/>
            <PromoBanner />
        </>
    );
}