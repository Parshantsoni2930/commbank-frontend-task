import React from 'react'
import styled from 'styled-components'
import { selectGoalsMap } from '../../../../store/goalsSlice'
import { useAppDispatch, useAppSelector } from '../../../../store/hooks'
import {
  setContent as setContentRedux,
  setIsOpen as setIsOpenRedux,
  setType as setTypeRedux
} from '../../../../store/modalSlice'
import { Card } from '../../../components/Card'

type Props = { id: string }

export default function GoalCard(props: Props) {

  const dispatch = useAppDispatch()

  const goal = useAppSelector(selectGoalsMap)[props.id]

  const onClick = (event: React.MouseEvent) => {

    event.stopPropagation()

    dispatch(setContentRedux(goal))

    dispatch(setTypeRedux('Goal'))

    dispatch(setIsOpenRedux(true))

  }

  const asLocaleDateString = (date: Date) =>
    new Date(date).toLocaleDateString()

  return (

    <Container key={goal.id} onClick={onClick}>

      <Icon>
        {goal.icon || "🎯"}
      </Icon>

      <GoalName>
        {goal.name}
      </GoalName>

      <TargetAmount>
        ${goal.targetAmount}
      </TargetAmount>

      <TargetDate>
        {asLocaleDateString(goal.targetDate)}
      </TargetDate>

    </Container>

  )

}

const Container = styled(Card)`

  display: flex;
  flex-direction: column;

  min-height: 160px;
  min-width: 160px;
  width: 33%;

  cursor: pointer;

  margin-left: 2rem;
  margin-right: 2rem;

  border-radius: 2rem;

  align-items: center;
  justify-content: center;

  text-align: center;

`

const Icon = styled.div`

  font-size: 2.5rem;
  margin-bottom: 0.5rem;

`

const GoalName = styled.h3`

  margin: 0.3rem 0;

`

const TargetAmount = styled.h2`

  font-size: 1.8rem;

`

const TargetDate = styled.h4`

  color: rgba(174, 174, 174, 1);

  font-size: 1rem;

`