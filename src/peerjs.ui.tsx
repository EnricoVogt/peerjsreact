import { useContext, useState } from 'react';
import { PeerJSContext } from './peerjs.context';
import { PeerJSConnection } from './peerjs.connection';

export function PeerJSUI() {
  const peerjs = useContext(PeerJSContext);
  const [value, setValue] = useState('');
  return (
    <>
      {peerjs.peerId}
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="peerId..."
      />
      <button onClick={() => peerjs.connect(value)}>connect</button>
      <ul>
        {Object.values(peerjs.dataConnections).map((item: any) => (
          <li key={item.peer}>
            <PeerJSConnection dataCon={item} />
          </li>
        ))}
      </ul>
    </>
  );
}
