/**
 * Alarmclock service.
 * Handle alarmclock application requests.
 */
angular
.module('Cleep')
.service('alarmclockService', ['rpcService',
function(rpcService) {
    var self = this;

    self.addAlarm = function(hour, minute, timeout, days, nonWorkingDays, volume, repeat, shuffle) {
        return rpcService.sendCommand('add_alarm', 'alarmclock', {
            alarm_time: { hour: hour, minute: minute },
            timeout: timeout,
            days: days,
            non_working_days: nonWorkingDays,
            volume: volume,
            repeat: repeat,
            shuffle: shuffle,
        });
    };

    self.removeAlarm = function(alarmUuid) {
        return rpcService.sendCommand('remove_alarm', 'alarmclock', {
            alarm_uuid: alarmUuid,
        });
    };

    self.toggleAlarm = function(alarmUuid) {
        return rpcService.sendCommand('toggle_alarm', 'alarmclock', {
            alarm_uuid: alarmUuid,
        });
    };
}]);
