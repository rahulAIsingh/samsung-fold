// Logger.js
import RNFS from 'react-native-fs';

const logFileName = 'WFS_EreadBack.txt'; // Log file name
const logFilePath = `${RNFS.DocumentDirectoryPath}/${logFileName}`; // Path to save logs

// Ensure the log file exists
const ensureLogFileExists = async () => {
  const exists = await RNFS.exists(logFilePath);
  if (!exists) {
    await RNFS.writeFile(logFilePath, '', 'utf8');
  }
};

// Write a log message
const writeLog = async (logMessage) => {
  try {
    await ensureLogFileExists();
    await RNFS.appendFile(logFilePath, `${new Date().toISOString()} - ${logMessage}\n`, 'utf8');
  } catch (error) {
    console.error('Failed to write log error');
  }
};

// Read logs (optional)
const readLogs = async () => {
  try {
    await ensureLogFileExists();
    return await RNFS.readFile(logFilePath, 'utf8');
  } catch (error) {
    console.log('Failed to read logs error');
    return '';
  }
};

export default {
  writeLog,
  readLogs,
  logFilePath, // Export path if needed
};
