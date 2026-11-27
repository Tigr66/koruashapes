import { Outlet } from 'react-router-dom';
import { Footer, Header } from '@/components';

const StoreLayout = () => (
    <>
        <Header />
        <Outlet />
        <Footer />
    </>
);

export default StoreLayout;
