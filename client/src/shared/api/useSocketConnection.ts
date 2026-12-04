import { useEffect } from 'react';
import { refreshSession } from './refreshSession';
import { socket } from './socket';

export function useSocketConnection() {
  useEffect(() => {
    const handleConnectError = async (error: Error) => {
      if (error.message !== 'UNAUTHORIZED') return;
      if (await refreshSession()) socket.connect();
    };

    socket.on('connect_error', handleConnectError);
    socket.connect();

    return () => {
      socket.off('connect_error', handleConnectError);
      socket.disconnect();
    };
  }, []);
}
