import moment from 'moment';
import Colors from '../../Constants/Colors';

export const data = [
 {
  id: 1,
  title: 'Today',
  time: '6:45/8 Hrs',
  checkInTime: moment().add(1, 'minutes').format('hh:mm A'),
  color: Colors.blueCard,
  progress: 0.3
 },
 {
  id: 1,
  title: 'This Week',
  time: '38/40 Hrs',
  checkInTime: moment().add(2, 'minutes').format('hh:mm A'),
  color: Colors.yellowCard,
  progress: 0.6
 },
 {
  id: 1,
  title: 'This Month',
  time: '72/160 Hrs',
  checkInTime: moment().add(3, 'minutes').format('hh:mm A'),
  color: Colors.greenCard,
  progress: 0.7
 },
 {
  id: 1,
  title: 'Remaining',
  time: '88/160 Hrs',
  checkInTime: moment().add(4, 'minutes').format('hh:mm A'),
  color: Colors.redCard,
  progress: 0.4
 }
];
