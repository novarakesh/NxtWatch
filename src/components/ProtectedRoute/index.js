import {Route, Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'

const ProtectedRoute = ({component: Component, ...rest}) => (
  <Route
    {...rest}
    render={props => {
      const token = Cookies.get('jwt_token')
      if (token) return <Component {...props} />
      return <Redirect to="/login" />
    }}
  />
)

export default ProtectedRoute