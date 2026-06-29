import { createContext, useContext } from 'react'
import { Auth0Provider, useAuth0 } from '@auth0/auth0-react'
import { auth0Config } from './auth0-config'

const AppContext = createContext(null)

function AppContextProvider({ children }) {
  const auth = useAuth0()

  return (
    <AppContext.Provider value={{ ...auth }}>
      {children}
    </AppContext.Provider>
  )
}

export function AuthProvider({ children }) {
  return (
    <Auth0Provider
      domain={auth0Config.domain}
      clientId={auth0Config.clientId}
      authorizationParams={{
        redirect_uri: auth0Config.redirectUri,
        ...(auth0Config.audience && { audience: auth0Config.audience }),
      }}
      cacheLocation={auth0Config.cacheLocation}
    >
      <AppContextProvider>
        {children}
      </AppContextProvider>
    </Auth0Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp debe usarse dentro de AuthProvider')
  return ctx
}
