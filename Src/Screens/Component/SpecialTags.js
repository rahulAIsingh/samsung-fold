import { View, Text } from 'react-native';
import FontSize from '../../Utility/FontSize';

const SpecialTags = ({ tags = [] }) => {
    if (!tags || tags.length === 0) {
        return null; // nothing to show
    }

    return (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
            {tags.map((tag, index) => (
                <View key={tag.TagName} style={{ backgroundColor: tag.TagColor, marginRight: 3, borderRadius: 3, paddingVertical: 1.6, paddingHorizontal: 2 }}>
                    <Text style={{
                        fontSize: FontSize.Size10, fontWeight: '600', textAlign: 'center', color: 'black',
                    }}>{tag.TagName} </Text>
                </View>
            ))}
        </View>
    );
};

export default SpecialTags;