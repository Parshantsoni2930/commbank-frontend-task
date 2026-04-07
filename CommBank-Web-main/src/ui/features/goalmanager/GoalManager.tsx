import React, { useEffect, useState } from 'react'
import EmojiPicker from '../../components/EmojiPicker'

import { faCalendarAlt } from '@fortawesome/free-regular-svg-icons'
import { faDollarSign, IconDefinition } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { MaterialUiPickersDate } from '@material-ui/pickers/typings/date'

import 'date-fns'
import styled from 'styled-components'

import { updateGoal as updateGoalApi } from '../../../api/lib'
import { Goal } from '../../../api/types'

import { selectGoalsMap, updateGoal as updateGoalRedux } from '../../../store/goalsSlice'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'

import DatePicker from '../../components/DatePicker'
import { Theme } from '../../components/Theme'


type Props = { goal: Goal }


export function GoalManager(props: Props) {

  const dispatch = useAppDispatch()

  const goal = useAppSelector(selectGoalsMap)[props.goal.id]

  const [name, setName] = useState<string | null>(null)
  const [targetDate, setTargetDate] = useState<Date | null>(null)
  const [targetAmount, setTargetAmount] = useState<number | null>(null)

  const [icon, setIcon] = useState((props.goal as any).icon || "")
  const [showPicker, setShowPicker] = useState(false)


  useEffect(() => {

    setName(props.goal.name)

    setTargetDate(props.goal.targetDate)

    setTargetAmount(props.goal.targetAmount)

    setIcon((props.goal as any).icon || "")

  }, [

    props.goal.id,
    props.goal.name,
    props.goal.targetDate,
    props.goal.targetAmount,

  ])


  const updateNameOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {

    const nextName = event.target.value

    setName(nextName)

    const updatedGoal: Goal = {

      ...props.goal,

      name: nextName,

      icon: icon

    }

    dispatch(updateGoalRedux(updatedGoal))

    updateGoalApi(props.goal.id, updatedGoal)

  }


  const updateTargetAmountOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {

    const nextTargetAmount = parseFloat(event.target.value)

    setTargetAmount(nextTargetAmount)

    const updatedGoal: Goal = {

      ...props.goal,

      name: name ?? props.goal.name,

      targetDate: targetDate ?? props.goal.targetDate,

      targetAmount: nextTargetAmount,

      icon: icon

    }

    dispatch(updateGoalRedux(updatedGoal))

    updateGoalApi(props.goal.id, updatedGoal)

  }


  const pickDateOnChange = (date: MaterialUiPickersDate) => {

    if (date != null) {

      setTargetDate(date)

      const updatedGoal: Goal = {

        ...props.goal,

        name: name ?? props.goal.name,

        targetDate: date ?? props.goal.targetDate,

        targetAmount: targetAmount ?? props.goal.targetAmount,

        icon: icon

      }

      dispatch(updateGoalRedux(updatedGoal))

      updateGoalApi(props.goal.id, updatedGoal)

    }

  }

  const pickEmojiOnClick = async (emoji: any, event: React.MouseEvent) => {
  event.stopPropagation()

  const newIcon = emoji.native || emoji.colons || ''

  setIcon(newIcon)
  setShowPicker(false)

  const updatedGoal: Goal = {
    ...props.goal,
    name: name ?? props.goal.name,
    targetDate: targetDate ?? props.goal.targetDate,
    targetAmount: targetAmount ?? props.goal.targetAmount,
    icon: newIcon,
  }

  dispatch(updateGoalRedux(updatedGoal))
  await updateGoalApi(props.goal.id, updatedGoal)
}


  return (

    <GoalManagerContainer>


      <NameInput
        value={name ?? ''}
        onChange={updateNameOnChange}
      />


      <Group>

        <Field name="Target Date" icon={faCalendarAlt} />

        <Value>

          <DatePicker
            value={targetDate}
            onChange={pickDateOnChange}
          />

        </Value>

      </Group>



      <Group>

        <Field name="Target Amount" icon={faDollarSign} />

        <Value>

          <StringInput
            value={targetAmount ?? ''}
            onChange={updateTargetAmountOnChange}
          />

        </Value>

      </Group>



      <Group>

        <Field name="Balance" icon={faDollarSign} />

        <Value>

          <StringValue>
            {props.goal.balance}
          </StringValue>

        </Value>

      </Group>



      <Group>

        <Field name="Date Created" icon={faCalendarAlt} />

        <Value>

          <StringValue>

            {new Date(props.goal.created).toLocaleDateString()}

          </StringValue>

        </Value>

      </Group>



      {/* EMOJI PICKER */}

      <Group>

        <Field name="Icon" icon={faDollarSign} />

        <Value>

          <button onClick={() => setShowPicker(!showPicker)}>
            Choose Icon
          </button>


          <div style={{fontSize:"2rem"}}>
            {icon}
          </div>


          {

            showPicker && (
              <EmojiPicker onClick={pickEmojiOnClick} />
            )

          }


        </Value>

      </Group>



    </GoalManagerContainer>

  )

}



type FieldProps = {

  name: string

  icon: IconDefinition

}



const Field = (props: FieldProps) => (

  <FieldContainer>

    <FontAwesomeIcon
      icon={props.icon}
      size="2x"
    />

    <FieldName>

      {props.name}

    </FieldName>

  </FieldContainer>

)



const GoalManagerContainer = styled.div`

  display: flex;

  flex-direction: column;

  width: 100%;

`



const Group = styled.div`

  display: flex;

  flex-direction: row;

  width: 100%;

  margin-top: 1.25rem;

  margin-bottom: 1.25rem;

`



const NameInput = styled.input`

  background-color: transparent;

  border: none;

  font-size: 4rem;

  font-weight: bold;

  color: ${({ theme }: { theme: Theme }) => theme.text};

`



const FieldName = styled.h1`

  font-size: 1.8rem;

  margin-left: 1rem;

  color: rgba(174,174,174,1);

`



const FieldContainer = styled.div`

  display: flex;

  flex-direction: row;

  align-items: center;

  width: 20rem;

`



const StringValue = styled.h1`

  font-size: 1.8rem;

  font-weight: bold;

`



const StringInput = styled.input`

  background-color: transparent;

  border: none;

  font-size: 1.8rem;

  font-weight: bold;

  color: ${({ theme }: { theme: Theme }) => theme.text};

`



const Value = styled.div`

  margin-left: 2rem;

`