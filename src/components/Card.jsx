import React from 'react'

function Card({ id, cardData, onCardFlip }) {
  return (
    <>
        <div
			className={`card ${cardData?.status && 'flipped'} ${
				cardData?.status
			}`}
			onClick={() => !cardData?.status && onCardFlip(id)}
		>
			<img src={cardData?.image} alt='pokemon-image' />
		</div>
    </>
  )
}

export default Card
