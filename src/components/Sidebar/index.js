import {Link, withRouter} from 'react-router-dom'
import {AiFillHome} from 'react-icons/ai'
import {HiFire} from 'react-icons/hi'
import {SiYoutubegaming} from 'react-icons/si'
import {MdPlaylistAdd} from 'react-icons/md'
import styled from 'styled-components'
import NxtWatchContext from '../../context/NxtWatchContext'

const SidebarContainer = styled.div`
  width: 240px;
  min-height: calc(100vh - 64px);
  background-color: ${({isDark}) => (isDark ? '#212121' : '#ffffff')};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 16px 0;
  position: sticky;
  top: 64px;
  flex-shrink: 0;

  @media (max-width: 767px) {
    display: none;
  }
`

const NavList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`

const NavItem = styled.li`
  a {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 12px 24px;
    text-decoration: none;
    background-color: ${({isActive, isDark}) => {
      if (isActive) return isDark ? '#383838' : '#f1f5f9'
      return 'transparent'
    }};
    &:hover {
      background-color: ${({isDark}) => (isDark ? '#383838' : '#f1f5f9')};
    }
  }
`

const NavText = styled.span`
  font-size: 15px;
  font-weight: ${({isActive}) => (isActive ? '700' : '500')};
  color: ${({isActive, isDark}) => {
    if (isActive) return '#ff0000'
    return isDark ? '#e2e8f0' : '#1e293b'
  }};
  font-family: 'Roboto', sans-serif;
`

const NavIcon = styled.span`
  font-size: 20px;
  color: ${({isActive, isDark}) => {
    if (isActive) return '#ff0000'
    return isDark ? '#94a3b8' : '#64748b'
  }};
  display: flex;
`

const ContactSection = styled.div`
  padding: 16px 24px;
`

const ContactTitle = styled.p`
  font-size: 16px;
  font-weight: 600;
  color: ${({isDark}) => (isDark ? '#e2e8f0' : '#1e293b')};
  font-family: 'Roboto', sans-serif;
  margin-bottom: 12px;
`

const SocialIcons = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
`

const SocialImg = styled.img`
  height: 28px;
`

const ContactText = styled.p`
  font-size: 14px;
  color: ${({isDark}) => (isDark ? '#94a3b8' : '#64748b')};
  font-family: 'Roboto', sans-serif;
  font-weight: 600;
`

const Sidebar = ({location}) => (
  <NxtWatchContext.Consumer>
    {({isDarkTheme}) => {
      const path = location.pathname
      const navLinks = [
        {to: '/', icon: <AiFillHome />, label: 'Home'},
        {to: '/trending', icon: <HiFire />, label: 'Trending'},
        {to: '/gaming', icon: <SiYoutubegaming />, label: 'Gaming'},
        {to: '/saved-videos', icon: <MdPlaylistAdd />, label: 'Saved videos'},
      ]

      return (
        <SidebarContainer isDark={isDarkTheme}>
          <NavList>
            {navLinks.map(({to, icon, label}) => {
              const isActive = path === to
              return (
                <NavItem key={to} isActive={isActive} isDark={isDarkTheme}>
                  <Link to={to}>
                    <NavIcon isActive={isActive} isDark={isDarkTheme}>
                      {icon}
                    </NavIcon>
                    <NavText isActive={isActive} isDark={isDarkTheme}>
                      {label}
                    </NavText>
                  </Link>
                </NavItem>
              )
            })}
          </NavList>
          <ContactSection>
            <ContactTitle isDark={isDarkTheme}>CONTACT US</ContactTitle>
            <SocialIcons>
              <SocialImg
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                alt="facebook logo"
              />
              <SocialImg
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                alt="twitter logo"
              />
              <SocialImg
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                alt="linkedin logo"
              />
            </SocialIcons>
            <ContactText isDark={isDarkTheme}>
              Enjoy! Now to see your channels and recommendations!
            </ContactText>
          </ContactSection>
        </SidebarContainer>
      )
    }}
  </NxtWatchContext.Consumer>
)

export default withRouter(Sidebar)
