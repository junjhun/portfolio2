import { useState } from 'react'
import './App.css'
import { Header, Navbar, StudentDetails } from './components';

function App() {
    const [currentPage, setCurrentPage] = useState('home');

    const renderPage = () => {
        switch(currentPage) {
            case 'home': return <Home setPage={setCurrentPage} />;
            case 'about': return <About />;
            // case 'projects': return <Projects />;
            default: return <Home setPage={setCurrentPage} />;
        }
    };

    return (
        <>
            {/*<Header />*/}
            <main className="bg-gradient-to-r from-indigo-500 via-purple-800 to-pink-500 min-h-screen flex items-center justify-center" >
                <div className="py-3 px-6 rounded-full border-2 border-solid border-gray-200 hover:scale-105 hover:shadow-xl transition-all duration-200" >
                    <h1 className="font-bold text-red-800 uppercase tracking-tight font-sans" > This is hello WOrld</h1>
                    <h2 className="focus:outline-none focus:ring-4 focus:ring-purple-200"> Hi hellow world</h2>
                </div>
            </main>

        </>
    );
}

export default App
