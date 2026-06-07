import styled from 'styled-components'

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  padding: 24px;
`

const FailureImg = styled.img`
  width: 320px;
  max-width: 80%;
`

const Title = styled.h1`
  font-size: 22px;
  font-weight: 700;
  color: ${({isDark}) => (isDark ? '#e2e8f0' : '#1e293b')};
  font-family: 'Roboto', sans-serif;
  margin: 20px 0 8px;
`

const Desc = styled.p`
  font-size: 15px;
  color: ${({isDark}) => (isDark ? '#94a3b8' : '#64748b')};
  font-family: 'Roboto', sans-serif;
  text-align: center;
  margin-bottom: 24px;
`

const RetryBtn = styled.button`
  background: #4f46e5;
  color: #fff;
  border: none;
  padding: 10px 28px;
  border-radius: 6px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  font-family: 'Roboto', sans-serif;
`

const FailureView = ({isDark, onRetry}) => (
  <Container>
    <FailureImg
      src={
        isDark
          ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
          : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
      }
      alt="failure view"
    />
    <Title isDark={isDark}>Oops! Something Went Wrong</Title>
    <Desc isDark={isDark}>
      We are having some trouble completing your request.
      <br />
      Please try again.
    </Desc>
    <RetryBtn onClick={onRetry}>Retry</RetryBtn>
  </Container>
)

export default FailureView
