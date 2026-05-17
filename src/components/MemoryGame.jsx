import React, { useState, useEffect } from 'react'
import Card from './Card'
import { getPokemons } from '../helper/pokemons';

const MAX_CARDS = 6;


function MemoryGame() {
    const [cardsData, setCardsData] = useState([]);
	const [flippedCard, setFlippedCard] = useState(-1);

	useEffect(() => {
		setCardsData(getPokemons(MAX_CARDS));
	}, [MAX_CARDS]);

	const checkForMatch = (currentCardId) => {
		if (cardsData[currentCardId].name === cardsData[flippedCard].name) {
			// Found a pair
			cardsData[currentCardId].status = 'match';
			cardsData[flippedCard].status = 'match';
			setCardsData([...cardsData]);
		} else {
			// Not matching
			cardsData[currentCardId].status = 'mismatch';
			cardsData[flippedCard].status = 'mismatch';
			setCardsData([...cardsData]);
			setTimeout(() => {
				cardsData[currentCardId].status = '';
				cardsData[flippedCard].status = '';
				setCardsData([...cardsData]);
			}, 1000);
		}
		setFlippedCard(-1);
	};

	const onCardFlip = (id) => {
		if (flippedCard === -1) {
			setFlippedCard(id);
			cardsData[id].status = 'flipped';
			setCardsData([...cardsData]);
		} else {
			checkForMatch(id);
		}
	};

  return (
   <div>
			<h1>Memory Game</h1>
			<div className='game'>
				<div className='cards'>
					{cardsData?.map((cardData, index) => (
						<Card
							key={index}
							id={index}
							cardData={cardData}
							onCardFlip={onCardFlip}
						/>
					))}
				</div>
			</div>
		</div>
  )
}

export default MemoryGame
