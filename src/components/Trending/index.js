import {Component} from 'react'
import Cookies from 'js-cookie'
import {HiFire} from 'react-icons/hi'
import {formatDistanceToNow} from 'date-fns'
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
  background-color: ${({isDark}) => (isDark ? '#383838' : '#f1f1f1')};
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

const VideoList = styled.ul`
  list-style: none;
  padding: 16px 24px;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
`

const VideoItem = styled.li``

const VideoLink = styled(Link)`
  text-decoration: none;
  display: flex;
  gap: 20px;
  align-items: flex-start;
`

const Thumbnail = styled.img`
  width: 240px;
  min-width: 240px;
  aspect-ratio: 16/9;
  object-fit: cover;
  border-radius: 6px;

  @media (max-width: 600px) {
    width: 100%;
    min-width: unset;
  }
`

const Meta = styled.div`
  flex: 1;
`

const Title = styled.p`
  font-size: 16px;
  font-weight: 600;
  color: ${({isDark}) => (isDark ? '#e2e8f0' : '#1e293b')};
  font-family: 'Roboto', sans-serif;
  margin: 0 0 6px;
`

const Channel = styled.p`
  font-size: 14px;
  color: ${({isDark}) => (isDark ? '#94a3b8' : '#64748b')};
  font-family: 'Roboto', sans-serif;
  margin: 0 0 4px;
`

const Stats = styled.p`
  font-size: 13px;
  color: ${({isDark}) => (isDark ? '#94a3b8' : '#64748b')};
  font-family: 'Roboto', sans-serif;
  margin: 0;
`

const STATUS = {loading: 'LOADING', success: 'SUCCESS', failure: 'FAILURE'}

class Trending extends Component {
  state = {videos: [], status: STATUS.loading}

  componentDidMount() {
    this.fetchVideos()
  }

  fetchVideos = async () => {
    this.setState({status: STATUS.loading})
    const token = Cookies.get('jwt_token')
    const response = await fetch('https://apis.ccbp.in/videos/trending', {
      headers: {Authorization: `Bearer ${token}`},
    })
    const data = await response.json()
    if (response.ok) {
      const videos = data.videos.map(v => ({
        id: v.id,
        title: v.title,
        thumbnailUrl: v.thumbnail_url,
        channel: {
          name: v.channel.name,
          profileImageUrl: v.channel.profile_image_url,
        },
        viewCount: v.view_count,
        publishedAt: v.published_at,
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
              <MainContent data-testid="trending" isDark={isDarkTheme}>
                <SectionHeader isDark={isDarkTheme}>
                  <HeaderIcon isDark={isDarkTheme}>
                    <HiFire />
                  </HeaderIcon>
                  <SectionTitle isDark={isDarkTheme}>Trending</SectionTitle>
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
                  <VideoList>
                    {videos.map(v => {
                      const timeAgo = formatDistanceToNow(
                        new Date(v.publishedAt),
                        {addSuffix: true},
                      )
                      return (
                        <VideoItem key={v.id}>
                          <VideoLink to={`/videos/${v.id}`}>
                            <Thumbnail
                              src={v.thumbnailUrl}
                              alt="video thumbnail"
                            />
                            <Meta>
                              <Title isDark={isDarkTheme}>{v.title}</Title>
                              <Channel isDark={isDarkTheme}>
                                {v.channel.name}
                              </Channel>
                              <Stats isDark={isDarkTheme}>
                                {v.viewCount} views • {timeAgo}
                              </Stats>
                            </Meta>
                          </VideoLink>
                        </VideoItem>
                      )
                    })}
                  </VideoList>
                )}
              </MainContent>
            </ContentArea>
          </PageLayout>
        )}
      </NxtWatchContext.Consumer>
    )
  }
}

export default Trending
