import { Outlet } from "react-router-dom"
import Header from "./Header"

const Layout = () => {
    return (
        <>
            <Header />
            <main className='container mx-auto py-8 px-4 md:px-8 xl:px-12'>
                <div className='coins-list'>
                    <Outlet />
                </div>
            </main>
        </>
    )
}

export default Layout