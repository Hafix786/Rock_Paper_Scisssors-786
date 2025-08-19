import React from 'react'

const GameStatus = ({result, handlePlayAgain}) => {
  return (
    <div className="my-12 flex flex-col items-center md:self-end z-10 animate-fade-in">
          <div className="text-white text-4xl font-extrabold">{result}</div>
          <button
            className="bg-white text-[rgb(30,49,81)] py-2 px-8 text-center rounded-xl my-6 cursor-pointer"
            onClick={handlePlayAgain}
          >
            PLAY AGAIN
          </button>
        </div>
  )
}

export default GameStatus