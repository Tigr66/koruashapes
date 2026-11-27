import { Route, Routes } from "react-router-dom";
import { Header, Footer } from "./components/Shell";
import { Collection, Home, ProductPage } from "./pages/Pages";
import {
    Cart,
    ChoosingBoard,
    Events,
    Favorites,
    Friends,
    OurStory,
    SearchPage,
    TechTalks,
    Videos,
} from "./pages/Stories";
import {
    Account,
    Contact,
    FAQ,
    Legal,
    NotFound,
    Shipping,
    SizeGuide,
    Warranty,
} from "./pages/Support";

export function AppRoutes() {
    return (
        <>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/collections/:kind" element={<Collection />} />
                <Route path="/products/:id" element={<ProductPage />} />
                <Route path="/our-story" element={<OurStory />} />
                <Route path="/choosing-a-board" element={<ChoosingBoard />} />
                <Route path="/videos" element={<Videos />} />
                <Route path="/tech-talks" element={<TechTalks />} />
                <Route path="/friends-family" element={<Friends />} />
                <Route path="/demos-events" element={<Events />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/favorites" element={<Favorites />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/account" element={<Account />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/size-guide" element={<SizeGuide />} />
                <Route path="/shipping-returns" element={<Shipping />} />
                <Route path="/warranty" element={<Warranty />} />
                <Route path="/privacy" element={<Legal kind="privacy" />} />
                <Route path="/terms" element={<Legal kind="terms" />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
            <Footer />
        </>
    );
}
