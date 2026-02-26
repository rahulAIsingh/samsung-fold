import * as Auth from './Apis/auth';
import { HubConnectionBuilder, LogLevel } from '@microsoft/signalr';

const SignalRManager = (() => {
    let connection = null;
    let isConnected = false;
    let shouldReconnect = false;

    const connect = async (onMessage) => {
        if (isConnected && connection) {
            console.log('S connected.');
            return;
        }

        try {
            shouldReconnect = true;

            connection = new HubConnectionBuilder()
                .withUrl(`${Auth.URL}/myhub`) // update to your Hub endpoint
                .configureLogging(LogLevel.Information)
                .withAutomaticReconnect()
                .build();

            
            // Event listener from the hub
            connection.on('MasterNotificationsUpdate', (receivedMessage) => {
                
                if (onMessage) onMessage(receivedMessage);
            });

            connection.onreconnecting((error) => {
                console.log('SignalR reconnecting... error ', JSON.stringify(error));
            });

            connection.onreconnected((connectionId) => {
                console.log('SignalR reconnected with connectionId ',);
            });

            connection.onclose((error) => {
                console.log('SignalR disconnected error');
                isConnected = false;

                if (shouldReconnect) {
                    console.log('Attempting to reconnect...');
                    setTimeout(() => {
                        connect(onMessage);
                    }, 5000);
                }
            });

            // --- Retry the initial start until success ---
            const startConnection = async (retries = 5) => {
                try {
                    await connection.start();
                    isConnected = true;
                    console.log('S connected!');
                } catch (err) {
                    console.log('S initial connect failed');
                    isConnected = false;
                    if (retries > 0 && shouldReconnect) {
                        setTimeout(() => startConnection(retries - 1), 3000);
                    }
                }
            };

            startConnection();

        } catch (error) {
            console.log('Error connecting to SignalR error');
        }
    };

    const disconnect = async () => {
        shouldReconnect = false;
        if (connection) {
            try {
                await connection.stop();
                console.log('SignalR disconnected.');
            } catch (err) {
                console.log('Error while disconnecting SignalR err');
            }
            connection = null;
            isConnected = false;
        }
    };

    return {
        connect,
        disconnect,
    };
})();


export default SignalRManager;