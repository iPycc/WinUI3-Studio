import AppNotification from './AppNotification.json' with { type: 'json' };
import BadgeNotificationManager from './BadgeNotificationManager.json' with { type: 'json' };
import JumpList from './JumpList.json' with { type: 'json' };

export default {
  id: 'Shell',
  title: 'Shell',
  zhTitle: 'Shell 通知',
  glyph: 'E7F4',
  items: [AppNotification, BadgeNotificationManager, JumpList],
};
