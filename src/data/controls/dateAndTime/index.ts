import CalendarDatePicker from './CalendarDatePicker.json' with { type: 'json' };
import CalendarView from './CalendarView.json' with { type: 'json' };
import DatePicker from './DatePicker.json' with { type: 'json' };
import TimePicker from './TimePicker.json' with { type: 'json' };

export default {
  id: 'DateAndTime',
  title: 'Date & time',
  zhTitle: '日期时间',
  glyph: 'E787',
  items: [CalendarDatePicker, CalendarView, DatePicker, TimePicker],
};
