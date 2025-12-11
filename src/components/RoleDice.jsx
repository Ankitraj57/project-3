import styled from "styled-components"

function RoleDice({currentDice, rollDice}) {

  return (
    <DiceContainer>
        <div className="dice"
        onClick={rollDice}>
            <img src={`/images/dice/dice_${currentDice}.png`} alt={`dice ${currentDice}`} />
        </div>
        <p>Click on Dice to roll</p>
    </DiceContainer>
  )
}

export default RoleDice

const DiceContainer = styled.div`
margin-top: 48px;
display: flex;
flex-direction: column;
align-items: center;

p {
    font-size: 24px;
}

.dice {
    cursor: pointer;
}
`;