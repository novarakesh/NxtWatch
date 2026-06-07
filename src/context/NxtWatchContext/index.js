import React from 'react'

const NxtWatchContext = React.createContext({
  isDarkTheme: false,
  savedVideos: [],
  toggleTheme: () => {},
  addSavedVideo: () => {},
  removeSavedVideo: () => {},
})

export default NxtWatchContext
