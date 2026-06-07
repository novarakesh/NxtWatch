import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import styled from 'styled-components'
import NxtWatchContext from '../../context/NxtWatchContext'

const BgContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: ${({isDark}) => (isDark ? '#212121' : '#f9f9f9')};
`

const FormCard = styled.div`
  background-color: ${({isDark}) => (isDark ? '#0f0f0f' : '#ffffff')};
  border-radius: 12px;
  padding: 48px 40px;
  width: 100%;
  max-width: 450px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.1);
`

const Logo = styled.img`
  width: 160px;
  display: block;
  margin: 0 auto 32px;
`

const Label = styled.label`
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: ${({isDark}) => (isDark ? '#94a3b8' : '#64748b')};
  margin-bottom: 6px;
  font-family: 'Roboto', sans-serif;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`

const Input = styled.input`
  width: 100%;
  padding: 10px 14px;
  border-radius: 6px;
  border: 1.5px solid ${({isDark}) => (isDark ? '#383838' : '#e2e8f0')};
  background-color: ${({isDark}) => (isDark ? '#181818' : '#f8fafc')};
  color: ${({isDark}) => (isDark ? '#ffffff' : '#1e293b')};
  font-size: 15px;
  font-family: 'Roboto', sans-serif;
  outline: none;
  box-sizing: border-box;
  &:focus {
    border-color: #4f46e5;
  }
`

const CheckboxRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
`

const CheckboxLabel = styled.label`
  font-size: 14px;
  color: ${({isDark}) => (isDark ? '#e2e8f0' : '#1e293b')};
  font-family: 'Roboto', sans-serif;
  cursor: pointer;
`

const LoginBtn = styled.button`
  width: 100%;
  padding: 12px;
  background-color: #4f46e5;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 700;
  font-family: 'Roboto', sans-serif;
  cursor: pointer;
  transition: background-color 0.2s;
  &:hover {
    background-color: #4338ca;
  }
`

const ErrorMsg = styled.p`
  color: #ff0b37;
  font-size: 13px;
  font-family: 'Roboto', sans-serif;
  margin-top: 4px;
`

const FieldGroup = styled.div`
  margin-bottom: 16px;
`

class Login extends Component {
  state = {
    username: '',
    password: '',
    showPassword: false,
    errorMsg: '',
    showError: false,
  }

  onSubmit = async e => {
    e.preventDefault()
    const {username, password} = this.state
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify({username, password}),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      Cookies.set('jwt_token', data.jwt_token, {expires: 30})
      const {history} = this.props
      history.replace('/')
    } else {
      this.setState({errorMsg: data.error_msg, showError: true})
    }
  }

  render() {
    const {username, password, showPassword, errorMsg, showError} = this.state
    const token = Cookies.get('jwt_token')
    if (token) return <Redirect to="/" />

    return (
      <NxtWatchContext.Consumer>
        {({isDarkTheme}) => (
          <BgContainer isDark={isDarkTheme}>
            <FormCard isDark={isDarkTheme}>
              <Logo
                src={
                  isDarkTheme
                    ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
                    : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
                }
                alt="website logo"
              />
              <form onSubmit={this.onSubmit}>
                <FieldGroup>
                  <Label htmlFor="username" isDark={isDarkTheme}>
                    USERNAME
                  </Label>
                  <Input
                    id="username"
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={e => this.setState({username: e.target.value})}
                    isDark={isDarkTheme}
                  />
                </FieldGroup>
                <FieldGroup>
                  <Label htmlFor="password" isDark={isDarkTheme}>
                    PASSWORD
                  </Label>
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    value={password}
                    onChange={e => this.setState({password: e.target.value})}
                    isDark={isDarkTheme}
                  />
                </FieldGroup>
                <CheckboxRow>
                  <input
                    type="checkbox"
                    id="showPassword"
                    checked={showPassword}
                    onChange={() =>
                      this.setState(prev => ({
                        showPassword: !prev.showPassword,
                      }))
                    }
                  />
                  <CheckboxLabel htmlFor="showPassword" isDark={isDarkTheme}>
                    Show Password
                  </CheckboxLabel>
                </CheckboxRow>
                <LoginBtn type="submit">Login</LoginBtn>
                {showError && <ErrorMsg>*{errorMsg}</ErrorMsg>}
              </form>
            </FormCard>
          </BgContainer>
        )}
      </NxtWatchContext.Consumer>
    )
  }
}

export default Login
