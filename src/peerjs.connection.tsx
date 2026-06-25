import { useEffect, useState } from 'react';

export function PeerJSConnection({ dataCon }) {
  const [msgToSend, setMsgToSend] = useState('');
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    dataCon.on('data', (x) => {
      setMessages((prev) => [...prev, { type: 0, text: x }]);
    });
  }, []);

  const send = () => {
    dataCon.send(msgToSend);
    setMessages((prev) => [...prev, { type: 1, text: msgToSend }]);
  };

  const close = () => {
    dataCon.close();
  };

  return (
    <>
      <div>Connected Peer: {dataCon.peer}</div>
      {messages.map((msg) => (
        <div style={{ display: 'flex' }}>
          <div>{msg.type ? '>>' : '<<'}</div>
          <div>{msg.text}</div>
        </div>
      ))}
      <hr />
      <textarea
        value={msgToSend}
        onChange={(e) => setMsgToSend(e.target.value)}
      />
      <button onClick={send}>send</button>
      <button onClick={close}>close connection</button>
    </>
  );
}
