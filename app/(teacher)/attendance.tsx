import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, Avatar, Badge, StatusBadge, Button } from '@/components/ui';
import { colors, typography, spacing, borderRadius } from '@/constants/theme';

type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused' | null;

interface Student {
  id: string;
  name: string;
  avatarUrl?: string;
  status: AttendanceStatus;
  checkInTime?: string;
  checkOutTime?: string;
}

interface ClassOption {
  id: string;
  name: string;
}

// Dummy data
const classes: ClassOption[] = [
  { id: '1', name: '전체' },
  { id: '2', name: '초등 3반' },
  { id: '3', name: '초등 4반' },
  { id: '4', name: '중등 1반' },
];

const dummyStudents: Student[] = [
  { id: '1', name: '김민수', status: 'present', checkInTime: '14:30' },
  { id: '2', name: '이서연', status: 'present', checkInTime: '14:25' },
  { id: '3', name: '박지훈', status: null },
  { id: '4', name: '최예은', status: 'late', checkInTime: '15:10' },
  { id: '5', name: '정하늘', status: 'absent' },
  { id: '6', name: '강도윤', status: 'present', checkInTime: '14:35', checkOutTime: '18:00' },
  { id: '7', name: '윤서준', status: null },
  { id: '8', name: '임수빈', status: 'excused' },
];

export default function AttendanceScreen() {
  const [selectedClass, setSelectedClass] = useState<string>('1');
  const [students, setStudents] = useState<Student[]>(dummyStudents);

  const today = new Date();
  const formattedDate = `${today.getMonth() + 1}월 ${today.getDate()}일 ${['일', '월', '화', '수', '목', '금', '토'][today.getDay()]}요일`;

  const stats = {
    present: students.filter(s => s.status === 'present' || s.status === 'late').length,
    absent: students.filter(s => s.status === 'absent').length,
    pending: students.filter(s => s.status === null).length,
  };

  const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
    setStudents(prev =>
      prev.map(s =>
        s.id === studentId
          ? {
              ...s,
              status,
              checkInTime: status === 'present' || status === 'late'
                ? new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
                : undefined,
            }
          : s
      )
    );
  };

  const renderStudent = ({ item }: { item: Student }) => (
    <Card style={styles.studentCard} variant="default">
      <View style={styles.studentInfo}>
        <Avatar name={item.name} size="md" source={item.avatarUrl} />
        <View style={styles.studentDetails}>
          <Text style={styles.studentName}>{item.name}</Text>
          {item.checkInTime && (
            <Text style={styles.checkTime}>
              등원 {item.checkInTime}
              {item.checkOutTime && ` · 하원 ${item.checkOutTime}`}
            </Text>
          )}
        </View>
        {item.status && <StatusBadge status={item.status} />}
      </View>

      <View style={styles.actionButtons}>
        <Pressable
          style={[
            styles.actionButton,
            styles.presentButton,
            item.status === 'present' && styles.actionButtonActive,
          ]}
          onPress={() => handleStatusChange(item.id, 'present')}
        >
          <Text style={[
            styles.actionButtonText,
            item.status === 'present' && styles.actionButtonTextActive,
          ]}>
            등원
          </Text>
        </Pressable>
        <Pressable
          style={[
            styles.actionButton,
            styles.checkoutButton,
            item.checkOutTime && styles.actionButtonActive,
          ]}
          onPress={() => {
            setStudents(prev =>
              prev.map(s =>
                s.id === item.id
                  ? { ...s, checkOutTime: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }) }
                  : s
              )
            );
          }}
          disabled={!item.checkInTime}
        >
          <Text style={[
            styles.actionButtonText,
            item.checkOutTime && styles.actionButtonTextActive,
            !item.checkInTime && styles.actionButtonTextDisabled,
          ]}>
            하원
          </Text>
        </Pressable>
        <Pressable
          style={[
            styles.actionButton,
            styles.absentButton,
            item.status === 'absent' && styles.absentButtonActive,
          ]}
          onPress={() => handleStatusChange(item.id, 'absent')}
        >
          <Text style={[
            styles.actionButtonText,
            item.status === 'absent' && styles.absentButtonTextActive,
          ]}>
            결석
          </Text>
        </Pressable>
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>출결 관리</Text>
        <Text style={styles.date}>{formattedDate}</Text>
      </View>

      {/* Class Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
        contentContainerStyle={styles.filterContent}
      >
        {classes.map((cls) => (
          <Pressable
            key={cls.id}
            style={[
              styles.filterChip,
              selectedClass === cls.id && styles.filterChipActive,
            ]}
            onPress={() => setSelectedClass(cls.id)}
          >
            <Text
              style={[
                styles.filterChipText,
                selectedClass === cls.id && styles.filterChipTextActive,
              ]}
            >
              {cls.name}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: colors.success }]}>{stats.present}</Text>
          <Text style={styles.statLabel}>출석</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: colors.error }]}>{stats.absent}</Text>
          <Text style={styles.statLabel}>결석</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: colors.gray[400] }]}>{stats.pending}</Text>
          <Text style={styles.statLabel}>미체크</Text>
        </View>
      </View>

      {/* Student List */}
      <FlatList
        data={students}
        renderItem={renderStudent}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  },
  header: {
    paddingHorizontal: spacing[4],
    paddingTop: spacing[4],
    paddingBottom: spacing[2],
    backgroundColor: colors.background.primary,
  },
  title: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    marginBottom: spacing[1],
  },
  date: {
    fontSize: typography.fontSize.base,
    color: colors.text.secondary,
  },
  filterContainer: {
    backgroundColor: colors.background.primary,
    maxHeight: 56,
  },
  filterContent: {
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[3],
    gap: spacing[2],
  },
  filterChip: {
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[2],
    borderRadius: borderRadius.full,
    backgroundColor: colors.gray[100],
    marginRight: spacing[2],
  },
  filterChipActive: {
    backgroundColor: colors.mint[400],
  },
  filterChipText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.text.secondary,
  },
  filterChipTextActive: {
    color: colors.white,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: colors.background.primary,
    paddingVertical: spacing[4],
    marginBottom: spacing[2],
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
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
  statDivider: {
    width: 1,
    backgroundColor: colors.gray[200],
  },
  listContent: {
    padding: spacing[4],
    gap: spacing[3],
  },
  studentCard: {
    padding: spacing[4],
  },
  studentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing[3],
  },
  studentDetails: {
    flex: 1,
    marginLeft: spacing[3],
  },
  studentName: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
  },
  checkTime: {
    fontSize: typography.fontSize.sm,
    color: colors.text.tertiary,
    marginTop: spacing[1],
  },
  actionButtons: {
    flexDirection: 'row',
    gap: spacing[2],
  },
  actionButton: {
    flex: 1,
    paddingVertical: spacing[2],
    borderRadius: borderRadius.md,
    alignItems: 'center',
    borderWidth: 1,
  },
  presentButton: {
    borderColor: colors.mint[200],
    backgroundColor: colors.mint[50],
  },
  checkoutButton: {
    borderColor: colors.gray[200],
    backgroundColor: colors.gray[50],
  },
  absentButton: {
    borderColor: colors.peach[200],
    backgroundColor: colors.peach[50],
  },
  actionButtonActive: {
    backgroundColor: colors.mint[400],
    borderColor: colors.mint[400],
  },
  absentButtonActive: {
    backgroundColor: colors.error,
    borderColor: colors.error,
  },
  actionButtonText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.text.secondary,
  },
  actionButtonTextActive: {
    color: colors.white,
  },
  actionButtonTextDisabled: {
    color: colors.gray[300],
  },
  absentButtonTextActive: {
    color: colors.white,
  },
});
