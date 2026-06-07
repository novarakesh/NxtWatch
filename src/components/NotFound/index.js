import styled from 'styled-components'
import NxtWatchContext from '../../context/NxtWatchContext'

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background-color: ${({isDark}) => (isDark ? '#212121' : '#f9f9f9')};
  padding: 24px;
`

const Img = styled.img`
  width: 380px;
  max-width: 80%;
`

const Title = styled.h1`
  font-size: 26px;
  font-weight: 700;
  color: ${({isDark}) => (isDark ? '#e2e8f0' : '#1e293b')};
  font-family: 'Roboto', sans-serif;
  margin: 24px 0 8px;
`

const Desc = styled.p`
  font-size: 16px;
  color: ${({isDark}) => (isDark ? '#94a3b8' : '#64748b')};
  font-family: 'Roboto', sans-serif;
  text-align: center;
`

const NotFound = () => (
  <NxtWatchContext.Consumer>
    {({isDarkTheme}) => (
      <Container isDark={isDarkTheme}>
        <Img
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png"
          alt="not found"
        />
        <Title isDark={isDarkTheme}>Page Not Found</Title>
        <Desc isDark={isDarkTheme}>
          We are sorry, the page you requested could not be found.
        </Desc>
      </Container>
    )}
  </NxtWatchContext.Consumer>
)

export default NotFound
