import {Link} from 'react-router-dom'
import {formatDistanceToNow} from 'date-fns'
import styled from 'styled-components'

const Card = styled.li`
  list-style: none;
  width: 100%;
`

const CardLink = styled(Link)`
  text-decoration: none;
  display: block;
`

const Thumbnail = styled.img`
  width: 100%;
  border-radius: 8px;
  aspect-ratio: 16/9;
  object-fit: cover;
`

const Info = styled.div`
  display: flex;
  gap: 12px;
  padding: 12px 4px;
`

const ChannelLogo = styled.img`
  height: 36px;
  width: 36px;
  border-radius: 50%;
  flex-shrink: 0;
`

const Meta = styled.div``

const Title = styled.p`
  font-size: 15px;
  font-weight: 600;
  color: ${({isDark}) => (isDark ? '#e2e8f0' : '#1e293b')};
  font-family: 'Roboto', sans-serif;
  margin: 0 0 4px;
  line-height: 1.4;
`

const ChannelName = styled.p`
  font-size: 13px;
  color: ${({isDark}) => (isDark ? '#94a3b8' : '#64748b')};
  font-family: 'Roboto', sans-serif;
  margin: 0 0 2px;
`

const StatsRow = styled.p`
  font-size: 13px;
  color: ${({isDark}) => (isDark ? '#94a3b8' : '#64748b')};
  font-family: 'Roboto', sans-serif;
  margin: 0;
`

const VideoCard = ({video, isDark}) => {
  const {id, title, thumbnailUrl, channel, viewCount, publishedAt} = video
  const timeAgo = formatDistanceToNow(new Date(publishedAt), {addSuffix: true})

  return (
    <Card>
      <CardLink to={`/videos/${id}`}>
        <Thumbnail src={thumbnailUrl} alt="video thumbnail" />
        <Info>
          <ChannelLogo src={channel.profileImageUrl} alt="channel logo" />
          <Meta>
            <Title isDark={isDark}>{title}</Title>
            <ChannelName isDark={isDark}>{channel.name}</ChannelName>
            <StatsRow isDark={isDark}>
              {viewCount} views • {timeAgo}
            </StatsRow>
          </Meta>
        </Info>
      </CardLink>
    </Card>
  )
}

export default VideoCard
