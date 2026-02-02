import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, Badge } from '@/components/ui';
import { colors, typography, spacing, borderRadius } from '@/constants/theme';

type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused' | null;

interface DayAttendance {
  date: number;
  status: AttendanceStatus;
  checkInTime?: string;
  checkOutTime?: string;
}

// Generate dummy calendar data
const generateMonthData = (): DayAttendance[] => {
  const today = new Date();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const data: DayAttendance[] = [];

  for (let i = 1; i <= daysInMonth; i++) {
    const dayOfWeek = new Date(today.getFullYear(), today.getMonth(), i).getDay();

    // Skip weekends
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      data.push({ date: i, status: null });
      continue;
    }

    // Past days have attendance data
    if (i < today.getDate()) {
      const random = Math.random();
      if (random > 0.9) {
        data.push({ date: i, status: 'absent' });
      } else if (random > 0.85) {
        data.push({ date: i, status: 'late', checkInTime: '15:20', checkOutTime: '19:00' });
      } else {
        data.push({
          date: i,
          status: 'present',
          checkInTime: `14:${Math.floor(Math.random() * 30 + 20)}`,
          checkOutTime: `18:${Math.floor(Math.random() * 30 + 30)}`,
        });
      }
    } else if (i === today.getDate()) {
      // Today
      data.push({ date: i, status: 'present', checkInTime: '14:30' });
    } else {
      // Future
      data.push({ date: i, status: null });
    }
  }

  return data;
};

const monthData = generateMonthData();
const weekDays = ['일', '월', '화', '수', '목', '금', '토'];

const todayAttendance = {
  status: 'present' as AttendanceStatus,
  checkInTime: '14:30',
  checkOutTime: undefined,
};

function getStatusColor(status: AttendanceStatus): string {
  switch (status) {
    case 'present': return colors.success;
    case 'absent': return colors.error;
    case 'late': return colors.warning;
    case 'excused': return colors.info;
    default: return 'transparent';
  }
}

function getStatusLabel(status: AttendanceStatus): string {
  switch (status) {
    case 'present': return '출석';
    case 'absent': return '결석';
    case 'late': return '지각';
    case 'excused': return '사유결석';
    default: return '';
  }
}

export default function ParentAttendanceScreen() {
  const today = new Date();
  const [selectedDate, setSelectedDate] = useState<number>(today.getDate());

  const monthName = `${today.getFullYear()}년 ${today.getMonth() + 1}월`;
  const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1).getDay();

  const selectedDayData = monthData.find(d => d.date === selectedDate);

  // Calculate monthly stats
  const stats = {
    present: monthData.filter(d => d.status === 'present').length,
    absent: monthData.filter(d => d.status === 'absent').length,
    late: monthData.filter(d => d.status === 'late').length,
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>출결 현황</Text>
          <Text style={styles.subtitle}>김민수의 출결 기록</Text>
        </View>

        {/* Today's Status */}
        <Card style={styles.todayCard} variant="elevated">
          <View style={styles.todayHeader}>
            <Text style={styles.todayTitle}>오늘의 출결</Text>
            <Badge
              variant={todayAttendance.status === 'present' ? 'success' : 'error'}
              size="md"
              dot
            >
              {getStatusLabel(todayAttendance.status)}
            </Badge>
          </View>
          <View style={styles.todayTimes}>
            <View style={styles.timeItem}>
              <Text style={styles.timeLabel}>등원</Text>
              <Text style={styles.timeValue}>{todayAttendance.checkInTime || '-'}</Text>
            </View>
            <View style={styles.timeDivider} />
            <View style={styles.timeItem}>
              <Text style={styles.timeLabel}>하원</Text>
              <Text style={styles.timeValue}>{todayAttendance.checkOutTime || '미하원'}</Text>
            </View>
          </View>
        </Card>

        {/* Monthly Stats */}
        <View style={styles.statsRow}>
          <View style={[styles.statItem, { backgroundColor: '#dcfce7' }]}>
            <Text style={[styles.statValue, { color: colors.success }]}>{stats.present}</Text>
            <Text style={styles.statLabel}>출석</Text>
          </View>
          <View style={[styles.statItem, { backgroundColor: '#fee2e2' }]}>
            <Text style={[styles.statValue, { color: colors.error }]}>{stats.absent}</Text>
            <Text style={styles.statLabel}>결석</Text>
          </View>
          <View style={[styles.statItem, { backgroundColor: '#fef3c7' }]}>
            <Text style={[styles.statValue, { color: colors.warning }]}>{stats.late}</Text>
            <Text style={styles.statLabel}>지각</Text>
          </View>
        </View>

        {/* Calendar */}
        <Card style={styles.calendarCard} variant="elevated">
          <Text style={styles.monthTitle}>{monthName}</Text>

          {/* Week day headers */}
          <View style={styles.weekDayRow}>
            {weekDays.map((day, index) => (
              <Text
                key={day}
                style={[
                  styles.weekDayText,
                  index === 0 && styles.sundayText,
                  index === 6 && styles.saturdayText,
                ]}
              >
                {day}
              </Text>
            ))}
          </View>

          {/* Calendar grid */}
          <View style={styles.calendarGrid}>
            {/* Empty cells for first week */}
            {Array(firstDayOfMonth).fill(null).map((_, i) => (
              <View key={`empty-${i}`} style={styles.calendarCell} />
            ))}

            {/* Day cells */}
            {monthData.map((day) => {
              const isToday = day.date === today.getDate();
              const isSelected = day.date === selectedDate;

              return (
                <Pressable
                  key={day.date}
                  style={[
                    styles.calendarCell,
                    isSelected && styles.selectedCell,
                  ]}
                  onPress={() => setSelectedDate(day.date)}
                >
                  <Text style={[
                    styles.dateText,
                    isToday && styles.todayDateText,
                    isSelected && styles.selectedDateText,
                  ]}>
                    {day.date}
                  </Text>
                  {day.status && (
                    <View
                      style={[
                        styles.statusDot,
                        { backgroundColor: getStatusColor(day.status) },
                      ]}
                    />
                  )}
                </Pressable>
              );
            })}
          </View>

          {/* Legend */}
          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.success }]} />
              <Text style={styles.legendText}>출석</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.error }]} />
              <Text style={styles.legendText}>결석</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.warning }]} />
              <Text style={styles.legendText}>지각</Text>
            </View>
          </View>
        </Card>

        {/* Selected Date Detail */}
        {selectedDayData && selectedDayData.status && (
          <Card style={styles.detailCard} variant="default">
            <Text style={styles.detailTitle}>
              {today.getMonth() + 1}월 {selectedDate}일 상세
            </Text>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>상태</Text>
              <Badge variant={selectedDayData.status === 'present' ? 'success' : selectedDayData.status === 'late' ? 'warning' : 'error'}>
                {getStatusLabel(selectedDayData.status)}
              </Badge>
            </View>
            {selectedDayData.checkInTime && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>등원 시간</Text>
                <Text style={styles.detailValue}>{selectedDayData.checkInTime}</Text>
              </View>
            )}
            {selectedDayData.checkOutTime && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>하원 시간</Text>
                <Text style={styles.detailValue}>{selectedDayData.checkOutTime}</Text>
              </View>
            )}
          </Card>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing[4],
    paddingBottom: spacing[8],
  },
  header: {
    marginBottom: spacing[4],
  },
  title: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
  },
  subtitle: {
    fontSize: typography.fontSize.base,
    color: colors.text.secondary,
    marginTop: spacing[1],
  },
  todayCard: {
    padding: spacing[4],
    marginBottom: spacing[4],
  },
  todayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing[4],
  },
  todayTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
  },
  todayTimes: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeItem: {
    flex: 1,
    alignItems: 'center',
  },
  timeLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.text.tertiary,
    marginBottom: spacing[1],
  },
  timeValue: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
  },
  timeDivider: {
    width: 1,
    height: 40,
    backgroundColor: colors.gray[200],
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing[3],
    marginBottom: spacing[4],
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing[3],
    borderRadius: borderRadius.md,
  },
  statValue: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
  },
  statLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    marginTop: spacing[1],
  },
  calendarCard: {
    padding: spacing[4],
    marginBottom: spacing[4],
  },
  monthTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing[4],
  },
  weekDayRow: {
    flexDirection: 'row',
    marginBottom: spacing[2],
  },
  weekDayText: {
    flex: 1,
    textAlign: 'center',
    fontSize: typography.fontSize.sm,
    color: colors.text.tertiary,
    fontWeight: typography.fontWeight.medium,
  },
  sundayText: {
    color: colors.error,
  },
  saturdayText: {
    color: colors.info,
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  calendarCell: {
    width: '14.28%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedCell: {
    backgroundColor: colors.mint[100],
    borderRadius: borderRadius.full,
  },
  dateText: {
    fontSize: typography.fontSize.base,
    color: colors.text.primary,
  },
  todayDateText: {
    fontWeight: typography.fontWeight.bold,
    color: colors.mint[500],
  },
  selectedDateText: {
    color: colors.mint[500],
    fontWeight: typography.fontWeight.semibold,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 2,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing[4],
    marginTop: spacing[4],
    paddingTop: spacing[4],
    borderTopWidth: 1,
    borderTopColor: colors.gray[100],
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: spacing[1],
  },
  legendText: {
    fontSize: typography.fontSize.sm,
    color: colors.text.tertiary,
  },
  detailCard: {
    padding: spacing[4],
  },
  detailTitle: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
    marginBottom: spacing[3],
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing[2],
  },
  detailLabel: {
    fontSize: typography.fontSize.base,
    color: colors.text.secondary,
  },
  detailValue: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.medium,
    color: colors.text.primary,
  },
});
