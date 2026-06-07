import Loader from 'react-loader-spinner'

const LoaderView = ({isDark}) => (
  <div
    className="loader-container"
    data-testid="loader"
    style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '60vh',
    }}
  >
    <Loader
      type="ThreeDots"
      color={isDark ? '#ffffff' : '#4f46e5'}
      height="50"
      width="50"
    />
  </div>
)

export default LoaderView
