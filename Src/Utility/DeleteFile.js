import RNFS from 'react-native-fs';

export const deleteTempFile = (filePath) => {
    try {
        RNFS.unlink(filePath).catch(() => {
            // ignore if deletion fails (file already removed, etc.)
        });
    } catch (error) {
      
    }
};
