import {Component} from 'react'
import Cookies from 'js-cookie'
import ReactPlayer from 'react-player'
import {formatDistanceToNow} from 'date-fns'
import {AiOutlineLike, AiOutlineDislike} from 'react-icons/ai'
import {MdPlaylistAdd} from 'react-icons/md'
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
  overflow-y: auto;
`

const VideoWrapper = styled.div`
  padding: 20px 24px;
  max-width: 900px;
`

const PlayerWrapper = styled.div`
  aspect-ratio: 16/9;
  width: 100%;
  margin-bottom: 16px;
  border-radius: 8px;
  overflow: hidden;
`

const VideoTitle = styled.h1`
  font-size: 18px;
  font-weight: 700;
  color: ${({isDark}) => (isDark ? '#e2e8f0' : '#1e293b')};
  font-family: 'Roboto', sans-serif;
  margin: 0 0 12px;
  line-height: 1.5;
`

const MetaRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  padding-bottom: 16px;
  border-bottom: 1px solid ${({isDark}) => (isDark ? '#383838' : '#e2e8f0')};
  margin-bottom: 20px;
`

const ViewsDate = styled.p`
  font-size: 14px;
  color: ${({isDark}) => (isDark ? '#94a3b8' : '#64748b')};
  font-family: 'Roboto', sans-serif;
  margin: 0;
`

const ActionButtons = styled.div`
  display: flex;
  gap: 16px;
`

const ActionBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 15px;
  font-weight: 600;
  font-family: 'Roboto', sans-serif;
  color: ${({isActive}) => (isActive ? '#2563eb' : '#64748b')};
  padding: 4px 0;
`

const ChannelRow = styled.div`
  display: flex;
  gap: 16px;
  align-items: flex-start;
  margin-bottom: 16px;
`

const ChannelLogo = styled.img`
  height: 48px;
  width: 48px;
  border-radius: 50%;
`

const ChannelInfo = styled.div``

const ChannelName = styled.p`
  font-size: 16px;
  font-weight: 700;
  color: ${({isDark}) => (isDark ? '#e2e8f0' : '#1e293b')};
  font-family: 'Roboto', sans-serif;
  margin: 0 0 4px;
`

const Subscribers = styled.p`
  font-size: 13px;
  color: ${({isDark}) => (isDark ? '#94a3b8' : '#64748b')};
  font-family: 'Roboto', sans-serif;
  margin: 0 0 12px;
`

const Description = styled.p`
  font-size: 15px;
  color: ${({isDark}) => (isDark ? '#94a3b8' : '#475569')};
  font-family: 'Roboto', sans-serif;
  line-height: 1.7;
  margin: 0;
`

const STATUS = {loading: 'LOADING', success: 'SUCCESS', failure: 'FAILURE'}

class VideoItemDetails extends Component {
  state = {
    video: null,
    status: STATUS.loading,
    liked: false,
    disliked: false,
  }

  componentDidMount() {
    this.fetchVideo()
  }

  fetchVideo = async () => {
    this.setState({status: STATUS.loading})
    const {match} = this.props
    const {id} = match.params
    const token = Cookies.get('jwt_token')
    const response = await fetch(`https://apis.ccbp.in/videos/${id}`, {
      headers: {Authorization: `Bearer ${token}`},
    })
    const data = await response.json()
    if (response.ok) {
      const v = data.video_details
      const video = {
        id: v.id,
        title: v.title,
        videoUrl: v.video_url,
        thumbnailUrl: v.thumbnail_url,
        channel: {
          name: v.channel.name,
          profileImageUrl: v.channel.profile_image_url,
          subscriberCount: v.channel.subscriber_count,
        },
        viewCount: v.view_count,
        publishedAt: v.published_at,
        description: v.description,
      }
      this.setState({video, status: STATUS.success})
    } else {
      this.setState({status: STATUS.failure})
    }
  }

  onLike = () => {
    this.setState(prev => ({liked: !prev.liked, disliked: false}))
  }

  onDislike = () => {
    this.setState(prev => ({disliked: !prev.disliked, liked: false}))
  }

  render() {
    const {video, status, liked, disliked} = this.state

    return (
      <NxtWatchContext.Consumer>
        {({isDarkTheme, savedVideos, addSavedVideo, removeSavedVideo}) => {
          const isSaved = video && savedVideos.some(v => v.id === video.id)

          const onSave = () => {
            if (isSaved) {
              removeSavedVideo(video.id)
            } else {
              addSavedVideo(video)
            }
          }

          return (
            <PageLayout>
              <Header />
              <ContentArea>
                <Sidebar />
                <MainContent
                  data-testid="videoItemDetails"
                  isDark={isDarkTheme}
                >
                  {status === STATUS.loading && (
                    <LoaderView isDark={isDarkTheme} />
                  )}
                  {status === STATUS.failure && (
                    <FailureView
                      isDark={isDarkTheme}
                      onRetry={this.fetchVideo}
                    />
                  )}
                  {status === STATUS.success && video && (
                    <VideoWrapper>
                      <PlayerWrapper>
                        <ReactPlayer
                          url={video.videoUrl}
                          width="100%"
                          height="100%"
                          controls
                        />
                      </PlayerWrapper>
                      <VideoTitle isDark={isDarkTheme}>
                        {video.title}
                      </VideoTitle>
                      <MetaRow isDark={isDarkTheme}>
                        <ViewsDate isDark={isDarkTheme}>
                          {video.viewCount} views •{' '}
                          {formatDistanceToNow(new Date(video.publishedAt), {
                            addSuffix: true,
                          })}
                        </ViewsDate>
                        <ActionButtons>
                          <ActionBtn isActive={liked} onClick={this.onLike}>
                            <AiOutlineLike size={20} />
                            Like
                          </ActionBtn>
                          <ActionBtn
                            isActive={disliked}
                            onClick={this.onDislike}
                          >
                            <AiOutlineDislike size={20} />
                            Dislike
                          </ActionBtn>
                          <ActionBtn isActive={isSaved} onClick={onSave}>
                            <MdPlaylistAdd size={20} />
                            {isSaved ? 'Saved' : 'Save'}
                          </ActionBtn>
                        </ActionButtons>
                      </MetaRow>
                      <ChannelRow>
                        <ChannelLogo
                          src={video.channel.profileImageUrl}
                          alt="channel logo"
                        />
                        <ChannelInfo>
                          <ChannelName isDark={isDarkTheme}>
                            {video.channel.name}
                          </ChannelName>
                          <Subscribers isDark={isDarkTheme}>
                            {video.channel.subscriberCount} subscribers
                          </Subscribers>
                          <Description isDark={isDarkTheme}>
                            {video.description}
                          </Description>
                        </ChannelInfo>
                      </ChannelRow>
                    </VideoWrapper>
                  )}
                </MainContent>
              </ContentArea>
            </PageLayout>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }
}

export default VideoItemDetails
