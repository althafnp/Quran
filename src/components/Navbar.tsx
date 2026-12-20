
import { LightMode, DarkMode } from '@mui/icons-material';
import { Tooltip } from '@mui/material';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

const Navbar = () => {
    const { darkMode, toggleTheme } = useTheme();
    const navigate = useNavigate();

    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState<number>(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY < 50) {
                setIsVisible(true);
            } else if (currentScrollY > lastScrollY) {
                setIsVisible(false);
            } else {
                setIsVisible(true);
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [lastScrollY]);

    return (
        <div
            className={`sticky top-4 z-50 px-4 md:px-16 lg:px-44
            transition-transform duration-500
            ${isVisible ? 'translate-y-0' : '-translate-y-24'}`}
        >
            <nav className="
                mx-auto rounded-2xl px-6 py-3
                flex items-center justify-between

                bg-white/60 dark:bg-gray-900/60
                backdrop-blur-xl backdrop-saturate-150

                border border-white/40 dark:border-white/10

                shadow-lg shadow-black/5
                dark:shadow-black/20

                transition-all duration-300
            ">
                {/* Logo */}
                <h1
                    onClick={() => navigate('/')}
                    className="
                        dark:text-white text-gray-900
                        text-lg md:text-2xl font-bold
                        cursor-pointer font-arabic
                    "
                >
                    القرآن
                </h1>

                {/* Theme Toggle */}
                <Tooltip title="Change Theme">
                    <button
                        onClick={toggleTheme}
                        className="
                            p-2 rounded-xl

                            bg-white/40 dark:bg-white/5
                            border border-gray-300/40
                            dark:border-white/10

                            hover:bg-white/80
                            dark:hover:bg-white/15

                            backdrop-blur-md
                            transition-all duration-300

                            hover:scale-105
                        "
                    >
                        {darkMode ? (
                            <LightMode className="text-yellow-400" />
                        ) : (
                            <DarkMode className="text-gray-800" />
                        )}
                    </button>
                </Tooltip>
            </nav>
        </div>
    );
};

export default Navbar;
