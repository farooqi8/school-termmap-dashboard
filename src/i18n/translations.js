/**
 * Translations Dictionary
 * Contains all UI text in English and Arabic
 */

export const translations = {
  en: {
    // Header & Navigation
    'app.title': 'TermMap Board',
    'app.subtitle': 'School Dashboard',
    'nav.dashboard': 'Dashboard',
    'nav.settings': 'Settings',
    'nav.logout': 'Logout',
    'nav.print': 'Print',
    
    // Auth
    'auth.login': 'Login',
    'auth.register': 'Register',
    'auth.email': 'Email Address',
    'auth.password': 'Password',
    'auth.name': 'Full Name',
    'auth.loggingIn': 'Logging in...',
    'auth.registering': 'Registering...',
    'auth.demoAccounts': 'Demo Accounts',
    'auth.adminAccount': 'Admin Account',
    'auth.userAccount': 'User Account (View-only)',
    'auth.autoFill': 'Click to auto-fill',
    'auth.noAccount': "Don't have an account?",
    'auth.registerHere': 'Register here',
    'auth.mockAuth': 'Mock Authentication - No real credentials required',
    'auth.loginTitle': 'School Dashboard Login',
    
    // Calendar Views
    'view.year': 'Year',
    'view.month': 'Month',
    'view.week': 'Week',
    'view.today': 'Today',
    'view.weekView': 'Week View',
    'view.monthView': 'Month View',
    'view.yearView': 'Year View',
    
    // Events
    'event.title': 'Event',
    'event.details': 'Event Details',
    'event.notes': 'Event Notes',
    'event.addNotes': 'Add notes about this event...',
    'event.save': 'Save',
    'event.saveNotes': 'Save Notes',
    'event.saving': 'Saving...',
    'event.delete': 'Delete Event',
    'event.deleting': 'Deleting...',
    'event.deleteConfirm': 'Are you sure you want to delete',
    'event.deleteWarning': 'This action cannot be undone.',
    'event.notFound': 'Event Not Found',
    'event.notFoundDesc': "The event you're looking for doesn't exist.",
    'event.changeHistory': 'Change History',
    'event.noHistory': 'No change history available',
    'event.lastUpdated': 'Last updated',
    'event.conflicts': 'Time Conflicts Detected',
    'event.conflictsDesc': 'This event overlaps with the following event(s):',
    'event.hasConflicts': 'Has conflicts',
    
    // Filters & Search
    'filter.title': 'Filters',
    'filter.stages': 'Stages',
    'filter.categories': 'Categories',
    'filter.clear': 'Clear Filters',
    'search.placeholder': 'Search events by title, notes, or category...',
    'search.searching': 'Searching',
    
    // Stats & Info
    'stats.totalEvents': 'Total Events',
    'stats.total': 'total',
    'stats.academicYear': 'Academic Year',
    'stats.noEvents': 'No events',
    'stats.moreEvents': 'more',
    
    // What's Next
    'whatsNext.title': "What's Next",
    'whatsNext.upcomingEvents': 'Upcoming Events',
    'whatsNext.noUpcoming': 'No upcoming events',
    'whatsNext.allCaughtUp': "You're all caught up!",
    
    // Legend
    'legend.title': 'Event Legend',
    'legend.categories': 'Categories',
    
    // Settings
    'settings.title': 'Settings',
    'settings.appearance': 'Appearance',
    'settings.language': 'Language',
    'settings.calendarView': 'Default Calendar View',
    'settings.ramadanMode': 'Ramadan Mode',
    'settings.ramadanDesc': 'Enable adjusted school schedule for Ramadan',
    'settings.ramadanActive': 'Ramadan Mode Active',
    'settings.ramadanAdjusted': 'Adjusted Schedule Active',
    
    // Common
    'common.back': 'Back',
    'common.backToDashboard': 'Back to Dashboard',
    'common.cancel': 'Cancel',
    'common.confirm': 'Confirm',
    'common.loading': 'Loading...',
    'common.loadingEvents': 'Loading events...',
    'common.loadingEvent': 'Loading event...',
    'common.date': 'Date',
    'common.time': 'Time',
    'common.by': 'by',
    
    // Days
    'day.sun': 'Sun',
    'day.mon': 'Mon',
    'day.tue': 'Tue',
    'day.wed': 'Wed',
    'day.thu': 'Thu',
    'day.fri': 'Fri',
    'day.sat': 'Sat',
    'day.sunday': 'Sunday',
    'day.monday': 'Monday',
    'day.tuesday': 'Tuesday',
    'day.wednesday': 'Wednesday',
    'day.thursday': 'Thursday',
    'day.friday': 'Friday',
    'day.saturday': 'Saturday',
    
    // Permissions
    'permission.viewOnly': 'View-only access',
    'permission.adminOnly': 'Admin privileges required',
    'permission.accessDenied': 'Access Denied',
    'permission.noPermission': "You don't have permission to access this page.",
  },
  
  ar: {
    // Header & Navigation
    'app.title': 'لوحة الخريطة الدراسية',
    'app.subtitle': 'لوحة تحكم المدرسة',
    'nav.dashboard': 'لوحة التحكم',
    'nav.settings': 'الإعدادات',
    'nav.logout': 'تسجيل الخروج',
    'nav.print': 'طباعة',
    
    // Auth
    'auth.login': 'تسجيل الدخول',
    'auth.register': 'إنشاء حساب',
    'auth.email': 'البريد الإلكتروني',
    'auth.password': 'كلمة المرور',
    'auth.name': 'الاسم الكامل',
    'auth.loggingIn': 'جاري تسجيل الدخول...',
    'auth.registering': 'جاري إنشاء الحساب...',
    'auth.demoAccounts': 'حسابات تجريبية',
    'auth.adminAccount': 'حساب المدير',
    'auth.userAccount': 'حساب المستخدم (للعرض فقط)',
    'auth.autoFill': 'انقر للملء التلقائي',
    'auth.noAccount': 'ليس لديك حساب؟',
    'auth.registerHere': 'سجل هنا',
    'auth.mockAuth': 'مصادقة تجريبية - لا حاجة لبيانات حقيقية',
    'auth.loginTitle': 'تسجيل الدخول إلى لوحة تحكم المدرسة',
    
    // Calendar Views
    'view.year': 'سنوي',
    'view.month': 'شهري',
    'view.week': 'أسبوعي',
    'view.today': 'اليوم',
    'view.weekView': 'العرض الأسبوعي',
    'view.monthView': 'العرض الشهري',
    'view.yearView': 'العرض السنوي',
    
    // Events
    'event.title': 'الحدث',
    'event.details': 'تفاصيل الحدث',
    'event.notes': 'ملاحظات الحدث',
    'event.addNotes': 'أضف ملاحظات حول هذا الحدث...',
    'event.save': 'حفظ',
    'event.saveNotes': 'حفظ الملاحظات',
    'event.saving': 'جاري الحفظ...',
    'event.delete': 'حذف الحدث',
    'event.deleting': 'جاري الحذف...',
    'event.deleteConfirm': 'هل أنت متأكد من حذف',
    'event.deleteWarning': 'لا يمكن التراجع عن هذا الإجراء.',
    'event.notFound': 'الحدث غير موجود',
    'event.notFoundDesc': 'الحدث الذي تبحث عنه غير موجود.',
    'event.changeHistory': 'سجل التغييرات',
    'event.noHistory': 'لا يوجد سجل تغييرات',
    'event.lastUpdated': 'آخر تحديث',
    'event.conflicts': 'تعارض في الأوقات',
    'event.conflictsDesc': 'يتعارض هذا الحدث مع الأحداث التالية:',
    'event.hasConflicts': 'يوجد تعارض',
    
    // Filters & Search
    'filter.title': 'التصفية',
    'filter.stages': 'المراحل',
    'filter.categories': 'الفئات',
    'filter.clear': 'مسح التصفية',
    'search.placeholder': 'ابحث في الأحداث حسب العنوان أو الملاحظات أو الفئة...',
    'search.searching': 'البحث',
    
    // Stats & Info
    'stats.totalEvents': 'إجمالي الأحداث',
    'stats.total': 'الإجمالي',
    'stats.academicYear': 'العام الدراسي',
    'stats.noEvents': 'لا توجد أحداث',
    'stats.moreEvents': 'المزيد',
    
    // What's Next
    'whatsNext.title': 'ما التالي',
    'whatsNext.upcomingEvents': 'الأحداث القادمة',
    'whatsNext.noUpcoming': 'لا توجد أحداث قادمة',
    'whatsNext.allCaughtUp': 'أنت على اطلاع بكل شيء!',
    
    // Legend
    'legend.title': 'دليل الأحداث',
    'legend.categories': 'الفئات',
    
    // Settings
    'settings.title': 'الإعدادات',
    'settings.appearance': 'المظهر',
    'settings.language': 'اللغة',
    'settings.calendarView': 'عرض التقويم الافتراضي',
    'settings.ramadanMode': 'وضع رمضان',
    'settings.ramadanDesc': 'تفعيل الجدول المدرسي المعدل لشهر رمضان',
    'settings.ramadanActive': 'وضع رمضان مفعّل',
    'settings.ramadanAdjusted': 'الجدول المعدل مفعّل',
    
    // Common
    'common.back': 'رجوع',
    'common.backToDashboard': 'العودة إلى لوحة التحكم',
    'common.cancel': 'إلغاء',
    'common.confirm': 'تأكيد',
    'common.loading': 'جاري التحميل...',
    'common.loadingEvents': 'جاري تحميل الأحداث...',
    'common.loadingEvent': 'جاري تحميل الحدث...',
    'common.date': 'التاريخ',
    'common.time': 'الوقت',
    'common.by': 'بواسطة',
    
    // Days
    'day.sun': 'الأحد',
    'day.mon': 'الاثنين',
    'day.tue': 'الثلاثاء',
    'day.wed': 'الأربعاء',
    'day.thu': 'الخميس',
    'day.fri': 'الجمعة',
    'day.sat': 'السبت',
    'day.sunday': 'الأحد',
    'day.monday': 'الاثنين',
    'day.tuesday': 'الثلاثاء',
    'day.wednesday': 'الأربعاء',
    'day.thursday': 'الخميس',
    'day.friday': 'الجمعة',
    'day.saturday': 'السبت',
    
    // Permissions
    'permission.viewOnly': 'وصول للعرض فقط',
    'permission.adminOnly': 'يتطلب صلاحيات المدير',
    'permission.accessDenied': 'تم رفض الوصول',
    'permission.noPermission': 'ليس لديك صلاحية للوصول إلى هذه الصفحة.',
  }
};

export default translations;
