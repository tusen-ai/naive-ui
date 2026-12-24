import type { NLocale } from './enUS'

const arDZ: NLocale = {
  name: 'ar-DZ',
  global: {
    undo: 'تراجع',
    redo: 'إعادة',
    confirm: 'تأكيد',
    clear: 'مسح'
  },
  Popconfirm: {
    positiveText: 'تأكيد',
    negativeText: 'إلغاء'
  },
  Cascader: {
    placeholder: 'يرجى التحديد',
    loading: 'جاري التحميل',
    loadingRequiredMessage: (label: string): string =>
      `يرجى تحميل جميع الـ ${label} الفرعية قبل التحقق منها.`
  },
  Time: {
    dateFormat: 'yyyy-MM-dd',
    dateTimeFormat: 'yyyy-MM-dd HH:mm:ss'
  },
  DatePicker: {
    yearFormat: 'yyyy',
    monthFormat: 'MMM',
    dayFormat: 'eeeeee',
    yearTypeFormat: 'yyyy',
    monthTypeFormat: 'yyyy-MM',
    dateFormat: 'yyyy-MM-dd',
    dateTimeFormat: 'yyyy-MM-dd HH:mm:ss',
    quarterFormat: 'yyyy-qqq',
    weekFormat: 'YYYY-w',
    clear: 'مسح',
    now: 'الآن',
    confirm: 'تأكيد',
    selectTime: 'اختيار الوقت',
    selectDate: 'اختيار التاريخ',
    datePlaceholder: 'اختيار التاريخ',
    datetimePlaceholder: 'اختيار التاريخ والوقت',
    monthPlaceholder: 'اختيار الشهر',
    yearPlaceholder: 'اختيار السنة',
    quarterPlaceholder: 'اختيار الربع',
    weekPlaceholder: 'اختيار الأسبوع',
    startDatePlaceholder: 'تاريخ البدء',
    endDatePlaceholder: 'تاريخ الانتهاء',
    startDatetimePlaceholder: 'تاريخ ووقت البدء',
    endDatetimePlaceholder: 'تاريخ ووقت الانتهاء',
    startMonthPlaceholder: 'شهر البدء',
    endMonthPlaceholder: 'شهر الانتهاء',
    monthBeforeYear: true,
    firstDayOfWeek: 6 as 0 | 1 | 2 | 3 | 4 | 5 | 6,
    today: 'اليوم'
  },
  DataTable: {
    checkTableAll: 'تحديد كل العناصر في الجدول',
    uncheckTableAll: 'إلغاء تحديد كل العناصر في الجدول',
    confirm: 'تأكيد',
    clear: 'مسح'
  },
  LegacyTransfer: {
    sourceTitle: 'المصدر',
    targetTitle: 'الهدف'
  },
  Transfer: {
    selectAll: 'تحديد الكل',
    unselectAll: 'إلغاء تحديد الكل',
    clearAll: 'مسح',
    total: (num: number): string => `إجمالي ${num} عنصر`,
    selected: (num: number): string => `${num} عنصر محدد`
  },
  Empty: {
    description: 'لا توجد بيانات'
  },
  Select: {
    placeholder: 'يرجى الاختيار'
  },
  TimePicker: {
    placeholder: 'اختيار الوقت',
    positiveText: 'تأكيد',
    negativeText: 'إلغاء',
    now: 'الآن',
    clear: 'مسح'
  },
  Pagination: {
    goto: 'اذهب إلى',
    selectionSuffix: 'صفحة'
  },
  DynamicTags: {
    add: 'إضافة'
  },
  Log: {
    loading: 'جاري التحميل'
  },
  Input: {
    placeholder: 'يرجى الإدخال'
  },
  InputNumber: {
    placeholder: 'يرجى الإدخال'
  },
  DynamicInput: {
    create: 'إنشاء'
  },
  ThemeEditor: {
    title: 'محرر النمط',
    clearAllVars: 'مسح جميع المتغيرات',
    clearSearch: 'مسح البحث',
    filterCompName: 'تصفية اسم المكون',
    filterVarName: 'تصفية اسم المتغير',
    import: 'استيراد',
    export: 'تصدير',
    restore: 'إعادة تعيين إلى الافتراضي'
  },
  Image: {
    tipPrevious: '(→) الصورة السابقة',
    tipNext: '(←) الصورة التالية',
    tipCounterclockwise: 'عكس عقارب الساعة',
    tipClockwise: 'اتجاه عقارب الساعة',
    tipZoomOut: 'تصغير',
    tipZoomIn: 'تكبير',
    tipDownload: 'للتحميل',
    tipClose: 'إغلاق (Esc زر)',
    tipOriginalSize: 'تكبير إلى الحجم الأصلي'
  },
  Heatmap: {
    less: 'أقل',
    more: 'أكثر',
    monthFormat: 'MMM',
    weekdayFormat: 'eeeeee'
  }
}

export default arDZ
