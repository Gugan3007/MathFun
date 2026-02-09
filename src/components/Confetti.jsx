import { useEffect, useState } from 'react';
import './Confetti.css';

// Array of celebration emojis and symbols
const confettiPieces = ['🎉', '⭐', '✨', '🌟', '💜', '💙', '💚', '💛', '🧡', '❤️', '🎈', '🎊', '🌈', '🦋', '🌸'];

function Confetti() {
    const [pieces, setPieces] = useState([]);

    useEffect(() => {
        // Create initial confetti pieces
        const createConfetti = () => {
            const newPieces = [];
            for (let i = 0; i < 30; i++) {
                newPieces.push({
                    id: i,
                    emoji: confettiPieces[Math.floor(Math.random() * confettiPieces.length)],
                    left: Math.random() * 100,
                    animationDuration: 4 + Math.random() * 6,
                    animationDelay: Math.random() * 5,
                    size: 0.8 + Math.random() * 1.2,
                });
            }
            setPieces(newPieces);
        };

        createConfetti();
    }, []);

    return (
        <div className="confetti-container">
            {pieces.map((piece) => (
                <span
                    key={piece.id}
                    className="confetti-piece"
                    style={{
                        left: `${piece.left}%`,
                        animationDuration: `${piece.animationDuration}s`,
                        animationDelay: `${piece.animationDelay}s`,
                        fontSize: `${piece.size}rem`,
                    }}
                >
                    {piece.emoji}
                </span>
            ))}
        </div>
    );
}

export default Confetti;
