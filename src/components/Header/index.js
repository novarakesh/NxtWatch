import {withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import Popup from 'reactjs-popup'
import {FaMoon, FaSun} from 'react-icons/fa'
import {FiLogOut} from 'react-icons/fi'
import styled from 'styled-components'
import NxtWatchContext from '../../context/NxtWatchContext'

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 24px;
  height: 64px;
  background-color: ${({isDark}) => (isDark ? '#212121' : '#ffffff')};
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 1px 4px rgba(0,0,0,0.1);
`

const Logo = styled.img`
  height: 28px;
  cursor: pointer;
`

const ActionsRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`

const IconBtn = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 22px;
  color: ${({isDark}) => (isDark ? '#ffffff' : '#212121')};
  display: flex;
  align-items: center;
  padding: 4px;
`

const ProfileImg = styled.img`
  height: 32px;
  border-radius: 50%;
`

const LogoutBtn = styled.button`
  border: 2px solid ${({isDark}) => (isDark ? '#ffffff' : '#3b82f6')};
  background: none;
  color: ${({isDark}) => (isDark ? '#ffffff' : '#3b82f6')};
  padding: 6px 18px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  font-family: 'Roboto', sans-serif;
`

const PopupOverlay = styled.div`
  background: rgba(0,0,0,0.5);
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
`

const PopupCard = styled.div`
  background: ${({isDark}) => (isDark ? '#313131' : '#ffffff')};
  border-radius: 12px;
  padding: 32px 40px;
  text-align: center;
  width: 340px;
`

const PopupText = styled.p`
  font-size: 18px;
  color: ${({isDark}) => (isDark ? '#e2e8f0' : '#1e293b')};
  margin-bottom: 24px;
  font-family: 'Roboto', sans-serif;
`

const PopupActions = styled.div`
  display: flex;
  gap: 16px;
  justify-content: center;
`

const CancelBtn = styled.button`
  border: 1.5px solid #94a3b8;
  background: none;
  color: #94a3b8;
  padding: 8px 24px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  font-family: 'Roboto', sans-serif;
`

const ConfirmBtn = styled.button`
  background: #4f46e5;
  color: #ffffff;
  border: none;
  padding: 8px 24px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  font-family: 'Roboto', sans-serif;
`

const Header = ({history}) => (
  <NxtWatchContext.Consumer>
    {({isDarkTheme, toggleTheme}) => {
      const onConfirmLogout = () => {
        Cookies.remove('jwt_token')
        history.replace('/login')
      }

      return (
        <Nav isDark={isDarkTheme}>
          <Logo
            src={
              isDarkTheme
                ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
                : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
            }
            alt='website logo'
            onClick={() => history.push('/')}
          />
          <ActionsRow>
            <IconBtn
              data-testid='theme'
              isDark={isDarkTheme}
              onClick={toggleTheme}
            >
              {isDarkTheme ? <FaSun /> : <FaMoon />}
            </IconBtn>
            <ProfileImg
              src='https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png'
              alt='profile'
            />
            <Popup
              modal
              trigger={
                <LogoutBtn isDark={isDarkTheme}>
                  <FiLogOut style={{marginRight: 4, verticalAlign: 'middle'}} />
                  Logout
                </LogoutBtn>
              }
              className='popup-content'
            >
              {close => (
                <PopupOverlay>
                  <PopupCard isDark={isDarkTheme}>
                    <PopupText isDark={isDarkTheme}>
                      Are you sure you want to logout?
                    </PopupText>
                    <PopupActions>
                      <CancelBtn onClick={close}>Cancel</CancelBtn>
                      <ConfirmBtn onClick={onConfirmLogout}>Confirm</ConfirmBtn>
                    </PopupActions>
                  </PopupCard>
                </PopupOverlay>
              )}
            </Popup>
          </ActionsRow>
        </Nav>
      )
    }}
  </NxtWatchContext.Consumer>
)

export default withRouter(Header)
