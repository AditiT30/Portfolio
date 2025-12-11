import React, { useState } from 'react';

const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleSidebar = () => {
        setIsOpen(!isOpen);
    };

    return (
        <>
            {/* Hamburger Icon */}
            <button className="hamburger-icon text-white" onClick={toggleSidebar}>
                ☰
            </button>

            {/* Sidebar Menu */}
            <div className={`sidebar ${isOpen ? 'open' : ''}`}>
                <nav>
                    <ul className="text-white">
                        <li>Home</li>
                        <li>About</li>
                        <li>Contact</li>
                    </ul>
                </nav>
            </div>

            {/* Overlay (optional, for closing when clicking outside) */}
            {isOpen && <div className="overlay" onClick={toggleSidebar}></div>}
        </>
    );
};

export default Sidebar;
