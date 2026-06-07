import {Component} from 'react'
import Cookies from 'js-cookie'
import {AiOutlineClose, AiOutlineSearch} from 'react-icons/ai'
import styled from 'styled-components'
import Header from '../Header'
import Sidebar from '../Sidebar'
import VideoCard from '../VideoCard'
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
  overflow-y: auto;
  background-color: ${({isDark}) => (isDark ? '#181818' : '#f9f9f9')};
`

const Banner = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  background-size: cover;
  background-position: center;
  padding: 32px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`

const BannerLeft = styled.div``

const BannerLogo = styled.img`
  height: 52px;
  margin-bottom: 16px;
`

const BannerText = styled.p`
  font-size: 20px;
  color: #00306e;
  font-family: 'Roboto', sans-serif;
  font-weight: 600;
  margin-bottom: 20px;
`

const GetItBtn = styled.button`
  border: 2px solid #00306e;
  background: transparent;
  color: #00306e;
  padding: 8px 20px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  font-family: 'Roboto', sans-serif;
`

const CloseBtn = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 20px;
  color: #212121;
  padding: 4px;
`

const SearchBar = styled.div`
  display: flex;
  margin: 20px 24px;
  max-width: 600px;
`

const SearchInput = styled.input`
  flex: 1;
  padding: 8px 14px;
  border: 1.5px solid ${({isDark}) => (isDark ? '#383838' : '#e2e8f0')};
  border-right: none;
  background: ${({isDark}) => (isDark ? '#181818' : '#ffffff')};
  color: ${({isDark}) => (isDark ? '#e2e8f0' : '#1e293b')};
  font-size: 15px;
  font-family: 'Roboto', sans-serif;
  outline: none;
  border-radius: 4px 0 0 4px;
`

const SearchBtn = styled.button`
  padding: 8px 18px;
  background: ${({isDark}) => (isDark ? '#383838' : '#f1f5f9')};
  border: 1.5px solid ${({isDark}) => (isDark ? '#606060' : '#e2e8f0')};
  border-left: none;
  cursor: pointer;
  font-size: 18px;
  color: ${({isDark}) => (isDark ? '#e2e8f0' : '#64748b')};
  border-radius: 0 4px 4px 0;
  display: flex;
  align-items: center;
`

const VideoGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
  padding: 16px 24px 32px;
  margin: 0;
`

const NoVideosContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 24px;
`

const NoVideosImg = styled.img`
  width: 320px;
  max-width: 80%;
`

const NoVideosTitle = styled.h1`
  font-size: 22px;
  font-weight: 700;
  color: ${({isDark}) => (isDark ? '#e2e8f0' : '#1e293b')};
  font-family: 'Roboto', sans-serif;
  margin: 20px 0 8px;
`

const NoVideosDesc = styled.p`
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

const STATUS = {loading: 'LOADING', success: 'SUCCESS', failure: 'FAILURE'}

class Home extends Component {
  state = {
    videos: [],
    status: STATUS.loading,
    searchInput: '',
    search: '',
    showBanner: true,
  }

  componentDidMount() {
    this.fetchVideos()
  }

  fetchVideos = async () => {
    this.setState({status: STATUS.loading})
    const {search} = this.state
    const token = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/videos/all?search=${search}`
    const options = {
      headers: {Authorization: `Bearer ${token}`},
    }
    const response = await fetch(url, options)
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

  onSearch = () => {
    const {searchInput} = this.state
    this.setState({search: searchInput}, this.fetchVideos)
  }

  render() {
    const {videos, status, searchInput, showBanner} = this.state

    return (
      <NxtWatchContext.Consumer>
        {({isDarkTheme}) => (
          <PageLayout>
            <Header />
            <ContentArea>
              <Sidebar />
              <MainContent data-testid="home" isDark={isDarkTheme}>
                {showBanner && (
                  <Banner data-testid="banner">
                    <BannerLeft>
                      <BannerLogo
                        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                        alt="nxt watch logo"
                      />
                      <BannerText>
                        Buy Nxt Watch Premium prepaid plans with UPI
                      </BannerText>
                      <GetItBtn>GET IT NOW</GetItBtn>
                    </BannerLeft>
                    <CloseBtn
                      data-testid="close"
                      onClick={() => this.setState({showBanner: false})}
                    >
                      <AiOutlineClose />
                    </CloseBtn>
                  </Banner>
                )}
                <SearchBar>
                  <SearchInput
                    value={searchInput}
                    onChange={e => this.setState({searchInput: e.target.value})}
                    onKeyDown={e => e.key === 'Enter' && this.onSearch()}
                    placeholder="Search"
                    isDark={isDarkTheme}
                  />
                  <SearchBtn
                    data-testid="searchButton"
                    onClick={this.onSearch}
                    isDark={isDarkTheme}
                  >
                    <AiOutlineSearch />
                  </SearchBtn>
                </SearchBar>

                {status === STATUS.loading && (
                  <LoaderView isDark={isDarkTheme} />
                )}
                {status === STATUS.failure && (
                  <FailureView
                    isDark={isDarkTheme}
                    onRetry={this.fetchVideos}
                  />
                )}
                {status === STATUS.success && videos.length === 0 && (
                  <NoVideosContainer>
                    <NoVideosImg
                      src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
                      alt="no videos"
                    />
                    <NoVideosTitle isDark={isDarkTheme}>
                      No Search results found
                    </NoVideosTitle>
                    <NoVideosDesc isDark={isDarkTheme}>
                      Try different keywords or remove search filter
                    </NoVideosDesc>
                    <RetryBtn onClick={this.onSearch}>Retry</RetryBtn>
                  </NoVideosContainer>
                )}
                {status === STATUS.success && videos.length > 0 && (
                  <VideoGrid>
                    {videos.map(v => (
                      <VideoCard key={v.id} video={v} isDark={isDarkTheme} />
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

export default Home
