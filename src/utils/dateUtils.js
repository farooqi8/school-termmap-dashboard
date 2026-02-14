/**
 * Date Utility Functions
 */

/**
 * Format date to YYYY-MM-DD
 * @param {Date} date - Date object
 * @returns {string}
 */
export const formatDate = (date) => {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Format time to HH:MM
 * @param {Date} date - Date object
 * @returns {string}
 */
export const formatTime = (date) => {
  const d = new Date(date);
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
};

/**
 * Format date for display
 * @param {string|Date} date - Date string or object
 * @returns {string} - e.g., "March 15, 2025"
 */
export const formatDateLong = (date) => {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
};

/**
 * Format date for display (short)
 * @param {string|Date} date - Date string or object
 * @returns {string} - e.g., "Mar 15"
 */
export const formatDateShort = (date) => {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric' 
  });
};

/**
 * Check if date is today
 * @param {string|Date} date - Date to check
 * @returns {boolean}
 */
export const isToday = (date) => {
  const d = new Date(date);
  const today = new Date();
  return d.toDateString() === today.toDateString();
};

/**
 * Check if date is in the past
 * @param {string|Date} date - Date to check
 * @returns {boolean}
 */
export const isPast = (date) => {
  const d = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return d < today;
};

/**
 * Check if date is in the future
 * @param {string|Date} date - Date to check
 * @returns {boolean}
 */
export const isFuture = (date) => {
  const d = new Date(date);
  const today = new Date();
  today.setHours(23, 59, 59, 999);
  return d > today;
};

/**
 * Get day name from date
 * @param {string|Date} date - Date
 * @returns {string} - e.g., "Monday"
 */
export const getDayName = (date) => {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { weekday: 'long' });
};

/**
 * Get short day name from date
 * @param {string|Date} date - Date
 * @returns {string} - e.g., "Mon"
 */
export const getDayNameShort = (date) => {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { weekday: 'short' });
};

/**
 * Get month name
 * @param {number} monthIndex - Month index (0-11)
 * @returns {string} - e.g., "January"
 */
export const getMonthName = (monthIndex) => {
  const date = new Date(2000, monthIndex, 1);
  return date.toLocaleDateString('en-US', { month: 'long' });
};

/**
 * Get days in month
 * @param {number} year - Year
 * @param {number} month - Month (0-11)
 * @returns {number}
 */
export const getDaysInMonth = (year, month) => {
  return new Date(year, month + 1, 0).getDate();
};

/**
 * Get first day of month (0 = Sunday)
 * @param {number} year - Year
 * @param {number} month - Month (0-11)
 * @returns {number}
 */
export const getFirstDayOfMonth = (year, month) => {
  return new Date(year, month, 1).getDay();
};

/**
 * Get dates for a week containing given date
 * @param {Date} date - Reference date
 * @returns {Array<Date>} - Array of 7 dates (Mon-Sun)
 */
export const getWeekDates = (date) => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Adjust when day is Sunday
  
  const monday = new Date(d.setDate(diff));
  const dates = [];
  
  for (let i = 0; i < 7; i++) {
    const weekDate = new Date(monday);
    weekDate.setDate(monday.getDate() + i);
    dates.push(weekDate);
  }
  
  return dates;
};

/**
 * Get dates for current week
 * @returns {Array<Date>}
 */
export const getCurrentWeekDates = () => {
  return getWeekDates(new Date());
};

/**
 * Get all dates in a month
 * @param {number} year - Year
 * @param {number} month - Month (0-11)
 * @returns {Array<Date>}
 */
export const getMonthDates = (year, month) => {
  const dates = [];
  const daysInMonth = getDaysInMonth(year, month);
  
  for (let i = 1; i <= daysInMonth; i++) {
    dates.push(new Date(year, month, i));
  }
  
  return dates;
};

/**
 * Get relative time string
 * @param {string|Date} date - Date to compare
 * @returns {string} - e.g., "Today", "Tomorrow", "In 3 days", "2 days ago"
 */
export const getRelativeTime = (date) => {
  const d = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  d.setHours(0, 0, 0, 0);
  
  const diffTime = d - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Tomorrow';
  if (diffDays === -1) return 'Yesterday';
  if (diffDays > 1) return `In ${diffDays} days`;
  if (diffDays < -1) return `${Math.abs(diffDays)} days ago`;
  
  return formatDateLong(date);
};

/**
 * Parse time string to minutes
 * @param {string} time - Time in HH:MM format
 * @returns {number} - Minutes from midnight
 */
export const parseTimeToMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

/**
 * Check if time1 is before time2
 * @param {string} time1 - Time in HH:MM format
 * @param {string} time2 - Time in HH:MM format
 * @returns {boolean}
 */
export const isTimeBefore = (time1, time2) => {
  return parseTimeToMinutes(time1) < parseTimeToMinutes(time2);
};

/**
 * Check if time ranges overlap
 * @param {string} start1 - Start time 1
 * @param {string} end1 - End time 1
 * @param {string} start2 - Start time 2
 * @param {string} end2 - End time 2
 * @returns {boolean}
 */
export const timeRangesOverlap = (start1, end1, start2, end2) => {
  const s1 = parseTimeToMinutes(start1);
  const e1 = parseTimeToMinutes(end1);
  const s2 = parseTimeToMinutes(start2);
  const e2 = parseTimeToMinutes(end2);
  
  return s1 < e2 && s2 < e1;
};

/**
 * Format timestamp for display
 * @param {number} timestamp - Unix timestamp
 * @returns {string} - e.g., "March 15, 2025 at 2:30 PM"
 */
export const formatTimestamp = (timestamp) => {
  const date = new Date(timestamp);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
};

/**
 * Get current academic year
 * @returns {string} - e.g., "2025-2026"
 */
export const getCurrentAcademicYear = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  
  // Academic year starts in September (month 8)
  if (month >= 8) {
    return `${year}-${year + 1}`;
  } else {
    return `${year - 1}-${year}`;
  }
};

/**
 * Get start of week (Monday)
 * @param {Date} date - Reference date
 * @returns {Date}
 */
export const getStartOfWeek = (date) => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  return new Date(d.setDate(diff));
};

/**
 * Get end of week (Sunday)
 * @param {Date} date - Reference date
 * @returns {Date}
 */
export const getEndOfWeek = (date) => {
  const start = getStartOfWeek(date);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  return end;
};
