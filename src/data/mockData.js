/**
 * Mock Data for TermMap Board
 * 15-20 sample events across 3 months with intentional conflicts
 */

// Helper to get dates relative to today
const getDate = (daysOffset) => {
  const date = new Date();
  date.setDate(date.getDate() + daysOffset);
  return date.toISOString().split('T')[0];
};

export const mockEvents = [
  // PAST EVENTS
  {
    id: 'evt-001',
    title: 'Math Midterm Exam',
    date: getDate(-15),
    startTime: '09:00',
    endTime: '11:00',
    category: 'exam',
    stage: 'high',
    notes: 'Chapters 1-5. Calculators allowed. Please bring your student ID.',
    lastUpdated: Date.now() - 1296000000,
    changeLog: [
      { 
        timestamp: Date.now() - 1296000000, 
        note: 'Updated exam duration to 2 hours', 
        changedBy: 'admin' 
      }
    ]
  },
  {
    id: 'evt-002',
    title: 'Science Fair Setup',
    date: getDate(-10),
    startTime: '08:00',
    endTime: '12:00',
    category: 'activity',
    stage: 'middle',
    notes: 'All middle school students to help set up the science fair displays in the gymnasium.',
    lastUpdated: Date.now() - 864000000,
    changeLog: [
      { 
        timestamp: Date.now() - 864000000, 
        note: 'Event created', 
        changedBy: 'admin' 
      }
    ]
  },
  {
    id: 'evt-003',
    title: 'Parent-Teacher Conference',
    date: getDate(-5),
    startTime: '13:00',
    endTime: '17:00',
    category: 'meeting',
    stage: 'primary',
    notes: 'Individual 15-minute slots. Please check the schedule outside the office.',
    lastUpdated: Date.now() - 432000000,
    changeLog: [
      { 
        timestamp: Date.now() - 432000000, 
        note: 'Event created', 
        changedBy: 'admin' 
      }
    ]
  },

  // CURRENT WEEK EVENTS
  {
    id: 'evt-004',
    title: 'English Literature Quiz',
    date: getDate(0), // Today
    startTime: '10:00',
    endTime: '11:00',
    category: 'exam',
    stage: 'high',
    notes: 'Shakespeare unit. Bring blue or black pen only.',
    lastUpdated: Date.now(),
    changeLog: [
      { 
        timestamp: Date.now(), 
        note: 'Event created', 
        changedBy: 'admin' 
      }
    ]
  },
  {
    id: 'evt-005',
    title: 'KG Art Class',
    date: getDate(0), // Today - CONFLICT with evt-004 (different stages, so OK)
    startTime: '10:30',
    endTime: '11:30',
    category: 'activity',
    stage: 'kg',
    notes: 'Finger painting session. Please send art smock.',
    lastUpdated: Date.now(),
    changeLog: [
      { 
        timestamp: Date.now(), 
        note: 'Event created', 
        changedBy: 'admin' 
      }
    ]
  },
  {
    id: 'evt-006',
    title: 'Sports Day Preparation',
    date: getDate(2),
    startTime: '08:00',
    endTime: '14:00',
    category: 'activity',
    stage: 'middle',
    notes: 'All middle school students participate in setting up for annual sports day.',
    lastUpdated: Date.now(),
    changeLog: [
      { 
        timestamp: Date.now(), 
        note: 'Event created', 
        changedBy: 'admin' 
      }
    ]
  },
  {
    id: 'evt-007',
    title: 'Chemistry Lab Exam',
    date: getDate(3),
    startTime: '09:00',
    endTime: '11:00',
    category: 'exam',
    stage: 'high',
    notes: 'Practical examination. Lab coats mandatory.',
    lastUpdated: Date.now(),
    changeLog: [
      { 
        timestamp: Date.now(), 
        note: 'Event created', 
        changedBy: 'admin' 
      }
    ]
  },

  // INTENTIONAL CONFLICT - Same date and overlapping times
  {
    id: 'evt-008',
    title: 'Biology Practical Test',
    date: getDate(3), // Same day as evt-007
    startTime: '09:30', // Overlaps with evt-007
    endTime: '11:30',
    category: 'exam',
    stage: 'high',
    notes: 'Microscope identification and dissection practical.',
    lastUpdated: Date.now(),
    changeLog: [
      { 
        timestamp: Date.now(), 
        note: 'CONFLICT: Overlaps with Chemistry Lab Exam', 
        changedBy: 'admin' 
      }
    ]
  },

  {
    id: 'evt-009',
    title: 'Project Submission Deadline',
    date: getDate(4),
    startTime: '00:00',
    endTime: '23:59',
    category: 'deadline',
    stage: 'high',
    notes: 'Final deadline for semester project submissions. Submit to department office or online portal.',
    lastUpdated: Date.now(),
    changeLog: [
      { 
        timestamp: Date.now(), 
        note: 'Event created', 
        changedBy: 'admin' 
      }
    ]
  },

  // UPCOMING EVENTS (Next 2 weeks)
  {
    id: 'evt-010',
    title: 'Staff Meeting',
    date: getDate(7),
    startTime: '14:00',
    endTime: '16:00',
    category: 'meeting',
    stage: 'primary',
    notes: 'Monthly staff coordination meeting. All primary teachers required.',
    lastUpdated: Date.now(),
    changeLog: [
      { 
        timestamp: Date.now(), 
        note: 'Event created', 
        changedBy: 'admin' 
      }
    ]
  },
  {
    id: 'evt-011',
    title: 'Field Trip - Science Museum',
    date: getDate(10),
    startTime: '08:00',
    endTime: '15:00',
    category: 'activity',
    stage: 'primary',
    notes: 'Grade 4 & 5 field trip. Permission slips required. Bring packed lunch.',
    lastUpdated: Date.now(),
    changeLog: [
      { 
        timestamp: Date.now(), 
        note: 'Event created', 
        changedBy: 'admin' 
      }
    ]
  },
  {
    id: 'evt-012',
    title: 'Arabic Oral Exam',
    date: getDate(12),
    startTime: '09:00',
    endTime: '12:00',
    category: 'exam',
    stage: 'middle',
    notes: 'Individual oral assessments. Check schedule for your time slot.',
    lastUpdated: Date.now(),
    changeLog: [
      { 
        timestamp: Date.now(), 
        note: 'Event created', 
        changedBy: 'admin' 
      }
    ]
  },

  // INTENTIONAL CONFLICT - Same date overlapping times
  {
    id: 'evt-013',
    title: 'Music Recital Practice',
    date: getDate(12), // Same as evt-012
    startTime: '10:00', // Overlaps with evt-012
    endTime: '12:00',
    category: 'activity',
    stage: 'middle',
    notes: 'Rehearsal for end-of-term music concert. All orchestra members required.',
    lastUpdated: Date.now(),
    changeLog: [
      { 
        timestamp: Date.now(), 
        note: 'CONFLICT: Overlaps with Arabic Oral Exam', 
        changedBy: 'admin' 
      }
    ]
  },

  {
    id: 'evt-014',
    title: 'Career Day',
    date: getDate(14),
    startTime: '09:00',
    endTime: '14:00',
    category: 'activity',
    stage: 'high',
    notes: 'Guest speakers from various professions. Optional attendance for grades 10-12.',
    lastUpdated: Date.now(),
    changeLog: [
      { 
        timestamp: Date.now(), 
        note: 'Event created', 
        changedBy: 'admin' 
      }
    ]
  },

  // FUTURE EVENTS (3-4 weeks out)
  {
    id: 'evt-015',
    title: 'Report Card Distribution',
    date: getDate(21),
    startTime: '08:00',
    endTime: '12:00',
    category: 'deadline',
    stage: 'kg',
    notes: 'KG report cards available for pickup at main office.',
    lastUpdated: Date.now(),
    changeLog: [
      { 
        timestamp: Date.now(), 
        note: 'Event created', 
        changedBy: 'admin' 
      }
    ]
  },
  {
    id: 'evt-016',
    title: 'Final Exams Begin',
    date: getDate(28),
    startTime: '07:30',
    endTime: '14:00',
    category: 'exam',
    stage: 'high',
    notes: 'First day of final examination period. Check individual exam schedule.',
    lastUpdated: Date.now(),
    changeLog: [
      { 
        timestamp: Date.now(), 
        note: 'Event created', 
        changedBy: 'admin' 
      }
    ]
  },

  // INTENTIONAL CONFLICT - Multiple events on same day
  {
    id: 'evt-017',
    title: 'Physics Final Exam',
    date: getDate(28), // Same as evt-016
    startTime: '09:00', // Specific time that overlaps
    endTime: '11:00',
    category: 'exam',
    stage: 'high',
    notes: 'Final physics examination. Calculators and formula sheets allowed.',
    lastUpdated: Date.now(),
    changeLog: [
      { 
        timestamp: Date.now(), 
        note: 'Part of final exam schedule', 
        changedBy: 'admin' 
      }
    ]
  },

  {
    id: 'evt-018',
    title: 'School Holiday - Spring Break',
    date: getDate(35),
    startTime: '00:00',
    endTime: '23:59',
    category: 'holiday',
    stage: 'kg',
    notes: 'School closed for spring break. Resumes on specified date.',
    lastUpdated: Date.now(),
    changeLog: [
      { 
        timestamp: Date.now(), 
        note: 'Event created', 
        changedBy: 'admin' 
      }
    ]
  },
  {
    id: 'evt-019',
    title: 'School Holiday - Spring Break',
    date: getDate(35),
    startTime: '00:00',
    endTime: '23:59',
    category: 'holiday',
    stage: 'primary',
    notes: 'School closed for spring break. Resumes on specified date.',
    lastUpdated: Date.now(),
    changeLog: [
      { 
        timestamp: Date.now(), 
        note: 'Event created', 
        changedBy: 'admin' 
      }
    ]
  },
  {
    id: 'evt-020',
    title: 'School Holiday - Spring Break',
    date: getDate(35),
    startTime: '00:00',
    endTime: '23:59',
    category: 'holiday',
    stage: 'middle',
    notes: 'School closed for spring break. Resumes on specified date.',
    lastUpdated: Date.now(),
    changeLog: [
      { 
        timestamp: Date.now(), 
        note: 'Event created', 
        changedBy: 'admin' 
      }
    ]
  },
  {
    id: 'evt-021',
    title: 'School Holiday - Spring Break',
    date: getDate(35),
    startTime: '00:00',
    endTime: '23:59',
    category: 'holiday',
    stage: 'high',
    notes: 'School closed for spring break. Resumes on specified date.',
    lastUpdated: Date.now(),
    changeLog: [
      { 
        timestamp: Date.now(), 
        note: 'Event created', 
        changedBy: 'admin' 
      }
    ]
  }
];

// Category and Stage Constants
export const categories = [
  { id: 'exam', label: 'Exam', color: 'exam', icon: '📝' },
  { id: 'holiday', label: 'Holiday', color: 'holiday', icon: '🎉' },
  { id: 'activity', label: 'Activity', color: 'activity', icon: '🎨' },
  { id: 'meeting', label: 'Meeting', color: 'meeting', icon: '👥' },
  { id: 'deadline', label: 'Deadline', color: 'deadline', icon: '⏰' }
];

export const stages = [
  { id: 'kg', label: 'KG' },
  { id: 'primary', label: 'Primary' },
  { id: 'middle', label: 'Middle' },
  { id: 'high', label: 'High' }
];
