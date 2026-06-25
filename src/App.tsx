import { PeerJSProvider } from './peerjs.provider';
import { PeerJSUI } from './peerjs.ui';

function App() {
  return (
    <PeerJSProvider>
      <PeerJSUI />
    </PeerJSProvider>
  );
}

export default App;
