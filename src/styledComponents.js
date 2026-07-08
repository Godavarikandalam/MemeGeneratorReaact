// Style your components here
import styled from 'styled-components'

export const Result = styled.div`
  background-image: url(${props => props.url});
  width: 350px;
  height: 350px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 20px;
  align-items: center;
`
export const Display = styled.p`
  color: white;
  font-size: ${props => props.font}px;
  font-family: 'Open Sans';
`
