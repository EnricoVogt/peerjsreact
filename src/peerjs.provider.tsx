import { useEffect, useRef, useState } from 'react';
import Peer from 'peerjs';
import { PeerJSContext } from './peerjs.context';

export function PeerJSProvider({ children }) {
  const peerRef = useRef(null);
  const [peerId, setPeerId] = useState(null);
  const [dataConnections, setDataConnections] = useState({});

  useEffect(() => {
    const peer = new Peer();
    peerRef.current = peer;

    const onOpen = (id) => {
      setPeerId(id);
    };

    const onConnection = (conn) => {
      setDataConnections((prev) => ({ ...prev, [conn.peer]: conn }));
      conn.on('close', () => {
        setDataConnections((prev) => {
          const copy = { ...prev };
          delete copy[conn.peer];
          return copy;
        });
      });
    };

    peer.on('open', onOpen);
    peer.on('connection', onConnection);
  }, []);

  const connect = (id) => {
    const peer = peerRef.current;
    const conn = peer.connect(id);
    console.log();
    conn.on('open', () => {
      console.log('ASDASD');
      setDataConnections((prev) => ({ ...prev, [conn.peer]: conn }));
    });
    conn.on('close', () => {
      setDataConnections((prev) => {
        const copy = { ...prev };
        delete copy[conn.peer];
        return copy;
      });
    });
  };

  return (
    <PeerJSContext.Provider
      value={{
        peerId,
        connect,
        dataConnections,
      }}
    >
      {children}
    </PeerJSContext.Provider>
  );
}
