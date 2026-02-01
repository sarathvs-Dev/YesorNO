import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";

export default function App() {
  const [noPos, setNoPos] = useState({ top: 200, left: 200 });
  const [yesClicked, setYesClicked] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const [particles, setParticles] = useState([]);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const containerRef = useRef(null);

  const moveNoButton = () => {
    const padding = 20;
    const btnW = 120;
    const btnH = 56;

    const maxX = window.innerWidth - btnW - padding;
    const maxY = window.innerHeight - btnH - padding;

    const randomX = Math.floor(Math.random() * maxX) + padding;
    const randomY = Math.floor(Math.random() * maxY) + padding;

    setNoPos({ top: randomY, left: randomX });
    setNoCount(prev => prev + 1);
  };

  const createParticles = (count) => {
    const newParticles = [];
    for (let i = 0; i < count; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * dimensions.width,
        y: Math.random() * dimensions.height,
        size: Math.random() * 20 + 10,
        color: `hsl(${Math.random() * 360}, 100%, 70%)`,
        rotation: Math.random() * 360,
        duration: Math.random() * 2 + 1
      });
    }
    return newParticles;
  };

  const handleYesClick = () => {
    setYesClicked(true);
    setParticles(createParticles(100));
    
    setTimeout(() => {
      setParticles([]);
    }, 3000);
  };

  const getNoText = () => {
    const texts = [
      "Are you sure?",
      "Really sure?",
      "Think again!",
      "Last chance!",
      "Surely not?",
      "You might regret this!",
      "Give it another thought!",
      "This is your final chance!",
      "Don't do this to me!",
      "I'm going to cry...",
      "You're breaking my heart!"
    ];
    return texts[Math.min(noCount, texts.length - 1)] || "No";
  };

  useEffect(() => {
    moveNoButton();
    setDimensions({
      width: window.innerWidth,
      height: window.innerHeight
    });
  }, []);

  return (
    <div 
      ref={containerRef}
      className="w-screen h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 overflow-hidden relative"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-4 h-4 rounded-full bg-gradient-to-r from-pink-300 to-purple-300 opacity-30"
            animate={{
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 100 - 50],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.2
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Celebration Confetti */}
      {yesClicked && (
        <>
          <Confetti
            width={dimensions.width}
            height={dimensions.height}
            recycle={false}
            numberOfPieces={200}
            gravity={0.1}
          />
          <div className="absolute inset-0">
            {particles.map(particle => (
              <motion.div
                key={particle.id}
                className="absolute rounded-full"
                style={{
                  width: particle.size,
                  height: particle.size,
                  background: particle.color,
                  left: particle.x,
                  top: particle.y,
                  rotate: particle.rotation
                }}
                animate={{
                  y: [0, -100],
                  opacity: [1, 0],
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: particle.duration,
                  ease: "easeOut"
                }}
              />
            ))}
          </div>
        </>
      )}

      {/* Main Content */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, type: "spring" }}
        className="relative z-10 text-center px-4"
      >
        {/* Question */}
        <motion.div
          animate={yesClicked ? { scale: 1.2, y: -20 } : {}}
          transition={{ duration: 0.3 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-gray-800 drop-shadow-lg">
            {yesClicked ? "Woohoo! You made my day! 🎉" : "Do you like this project? 😄"}
          </h1>
          
          {yesClicked && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl text-purple-600 font-semibold mb-8"
            >
              Thank you! ❤️
            </motion.p>
          )}
        </motion.div>

        {/* Yes Button */}
        <motion.button
          onClick={handleYesClick}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="relative px-8 py-4 bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-white rounded-full shadow-2xl text-xl md:text-2xl font-bold mb-8 mx-4 overflow-hidden group"
        >
          <span className="relative z-10">YES! Absolutely! 🎯</span>
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-green-400"
            initial={{ x: "-100%" }}
            whileHover={{ x: 0 }}
            transition={{ duration: 0.3 }}
          />
        </motion.button>

        {/* No Button */}
        <motion.button
          onMouseEnter={moveNoButton}
          onMouseMove={moveNoButton}
          onClick={moveNoButton}
          style={{ top: noPos.top, left: noPos.left }}
          animate={{
            scale: [1, 1.05, 1],
            rotate: [0, -5, 5, -5, 0],
          }}
          transition={{
            duration: 0.5,
            repeat: noCount > 3 ? Infinity : 0,
            repeatDelay: 0.2
          }}
          className="fixed px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-full shadow-2xl text-lg font-bold transition-all duration-300 hover:shadow-3xl z-20"
        >
          <span className="flex items-center gap-2">
            {getNoText()} 
            {noCount > 5 && " 😭"}
          </span>
          
          {/* Fun counter bubble */}
          {noCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-2 -right-2 bg-yellow-500 text-black text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center"
            >
              {noCount}
            </motion.span>
          )}
        </motion.button>

        {/* Fun messages */}
        <AnimatePresence>
          {noCount > 2 && !yesClicked && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-8 p-4 bg-white/80 backdrop-blur-sm rounded-2xl max-w-md mx-auto"
            >
              <p className="text-gray-700 font-medium">
                {noCount > 5 ? "Okay, you're persistent! But Yes is waiting for you! 🥺" :
                 noCount > 3 ? "The Yes button feels lonely... give it some love! 💕" :
                 "Hmm... trying to escape? 😏"}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating emojis on Yes click */}
        {yesClicked && (
          <div className="absolute inset-0 pointer-events-none">
            {["❤️", "🎉", "✨", "🥳", "🌟", "💖", "🎊", "😍"].map((emoji, i) => (
              <motion.div
                key={i}
                className="absolute text-4xl"
                initial={{ y: 100, opacity: 0 }}
                animate={{ 
                  y: -100,
                  opacity: [0, 1, 0],
                  x: Math.random() * 100 - 50
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.2,
                  ease: "easeOut"
                }}
                style={{
                  left: `${20 + (i * 10)}%`
                }}
              >
                {emoji}
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Cute footer */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-4 text-gray-600 text-sm"
      >
        {yesClicked ? "Made with ❤️ and confetti!" : "Choose wisely! 😊"}
      </motion.div>
    </div>
  );
}