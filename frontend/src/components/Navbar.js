import React from 'react';

function Navbar({ user, onLogout }) {
    return (
        <nav className="navbar">
            <div className="navbar-content">
                <h1>🎬 Movie Rating System</h1>
                {user && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span style={{ color: '#666', fontWeight: '600' }}>
                            Welcome, {user.username}!
                        </span>
                        <button onClick={onLogout}>Logout</button>
                    </div>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
