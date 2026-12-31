// App-wide settings
import { Platform } from 'react-native';

// Name shown when sharing
export const APP_NAME = 'Deliverance Prayer';

// Store links
export const PLAY_STORE_LINK = 'https://play.google.com/store/apps/details?id=org.jsrc.deliveranceprayer';
export const APP_STORE_LINK = 'https://apps.apple.com/app/id6851527188';

// Link used when sharing: App Store on iPhone/iPad, Play Store everywhere else
export const APP_LINK = Platform.OS === 'ios' ? APP_STORE_LINK : PLAY_STORE_LINK;