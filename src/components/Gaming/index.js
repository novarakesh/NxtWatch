import {Component} from 'react'
import Cookies from 'js-cookie'
import {SiYoutubegaming} from 'react-icons/si'
import {Link} from 'react-router-dom'
import styled from 'styled-components'
import Header from '../Header'
import Sidebar from '../Sidebar'
import LoaderView from '../LoaderView'
import FailureView from '../FailureView'
import NxtWatchContext from '../../context/NxtWatchContext'

const PageLayout = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`

const ContentArea = styled.div`
  display: flex;
  flex: 1;
`

const MainContent = styled.div`
  flex: 1;
  background-color: ${({isDark}) => (isDark ? '#0f0f0f' : '#f9f9f9')};
`

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 24px;
  background-color: ${({isDark}) => (isDark ? '#181818' : '#f1f1f1')};
  border-bottom: 1px solid ${({isDark}) => (isDark ? '#383838' : '#e2e8f0')};
`

const HeaderIcon = styled.div`
  background-color: ${({isDark}) => (isDark ? '#383838' : '#ebebeb')};
  border-radius: 50%;
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  color: #ff0000;
`

const SectionTitle = styled.h1`
  font-size: 24px;
  font-weight: 700;
  color: ${({isDark}) => (isDark ? '#e2e8f0' : '#1e293b')};
  font-family: 'Roboto', sans-serif;
  margin: 0;
`

const VideoGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 20px;
  padding: 20px 24px;
  margin: 0;
  list-style: none;
`

const VideoItem = styled.li``

const VideoLink = styled(Link)`
  text-decoration: none;
  display: block;
`

const Thumbnail = styled.img`
  width: 100%;
  aspect-ratio: 3/4;
  object-fit: cover;
  border-radius: 6px;
`

const Title = styled.p`
  font-size: 15px;
  font-weight: 600;
  color: ${({isDark}) => (isDark ? '#e2e8f0' : '#1e293b')};
  font-family: 'Roboto', sans-serif;
  margin: 8px 0 4px;
`

const Views = styled.p`
  font-size: 13px;
  color: ${({isDark}) => (isDark ? '#94a3b8' : '#64748b')};
  font-family: 'Roboto', sans-serif;
  margin: 0;
`

const STATUS = {loading: 'LOADING', success: 'SUCCESS', failure: 'FAILURE'}

class Gaming extends Component {
  state = {videos: [], status: STATUS.loading}

  componentDidMount() {
    this.fetchVideos()
  }

  fetchVideos = async () => {
    this.setState({status: STATUS.loading})
    const token = Cookies.get('jwt_token')
    const response = await fetch('https://apis.ccbp.in/videos/gaming', {
      headers: {Authorization: `Bearer ${token}`},
    })
    const data = await response.json()
    if (response.ok) {
      const videos = data.videos.map(v => ({
        id: v.id,
        title: v.title,
        thumbnailUrl: v.thumbnail_url,
        viewCount: v.view_count,
      }))
      this.setState({videos, status: STATUS.success})
    } else {
      this.setState({status: STATUS.failure})
    }
  }

  render() {
    const {videos, status} = this.state

    return (
      <NxtWatchContext.Consumer>
        {({isDarkTheme}) => (
          <PageLayout>
            <Header />
            <ContentArea>
              <Sidebar />
              <MainContent data-testid="gaming" isDark={isDarkTheme}>
                <SectionHeader isDark={isDarkTheme}>
                  <HeaderIcon isDark={isDarkTheme}>
                    <SiYoutubegaming />
                  </HeaderIcon>
                  <SectionTitle isDark={isDarkTheme}>Gaming</SectionTitle>
                </SectionHeader>

                {status === STATUS.loading && (
                  <LoaderView isDark={isDarkTheme} />
                )}
                {status === STATUS.failure && (
                  <FailureView
                    isDark={isDarkTheme}
                    onRetry={this.fetchVideos}
                  />
                )}
                {status === STATUS.success && (
                  <VideoGrid>
                    {videos.map(v => (
                      <VideoItem key={v.id}>
                        <VideoLink to={`/videos/${v.id}`}>
                          <Thumbnail
                            src={v.thumbnailUrl}
                            alt="video thumbnail"
                          />
                          <Title isDark={isDarkTheme}>{v.title}</Title>
                          <Views isDark={isDarkTheme}>
                            {v.viewCount} Watching Worldwide
                          </Views>
                        </VideoLink>
                      </VideoItem>
                    ))}
                  </VideoGrid>
                )}
              </MainContent>
            </ContentArea>
          </PageLayout>
        )}
      </NxtWatchContext.Consumer>
    )
  }
}

export default Gaming
