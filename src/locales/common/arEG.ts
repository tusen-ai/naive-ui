import type { NLocale } from './enUS'

const arEG: NLocale = {
  name: 'ar-EG',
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
    placeholder: 'يرجى الاختيار',
    loading: 'جارٍ التحميل',
    loadingRequiredMessage: (label: string): string =>
      `يرجى تحميل كل العناصر الفرعية التابعة لـ ${label} قبل تحديده.`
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
    startDatePlaceholder: 'تاريخ البداية',
    endDatePlaceholder: 'تاريخ النهاية',
    startDatetimePlaceholder: 'تاريخ ووقت البداية',
    endDatetimePlaceholder: 'تاريخ ووقت النهاية',
    startMonthPlaceholder: 'شهر البداية',
    endMonthPlaceholder: 'شهر النهاية',
    monthBeforeYear: true,
    firstDayOfWeek: 6 as 0 | 1 | 2 | 3 | 4 | 5 | 6,
    today: 'اليوم'
  },
  DataTable: {
    checkTableAll: 'تحديد الكل في الجدول',
    uncheckTableAll: 'إلغاء تحديد الكل في الجدول',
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
    total: (num: number): string =>
      num === 1
        ? 'إجمالي عنصر واحد'
        : num === 2
          ? 'إجمالي عنصرين'
          : num >= 3 && num <= 10
            ? `إجمالي ${num} عناصر`
            : `إجمالي ${num} عنصرًا`,
    selected: (num: number): string =>
      num === 1
        ? 'تم تحديد عنصر واحد'
        : num === 2
          ? 'تم تحديد عنصرين'
          : num >= 3 && num <= 10
            ? `تم تحديد ${num} عناصر`
            : `تم تحديد ${num} عنصرًا`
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
    goto: 'الانتقال إلى',
    selectionSuffix: 'صفحة'
  },
  DynamicTags: {
    add: 'إضافة'
  },
  Log: {
    loading: 'جارٍ التحميل'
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
    title: 'محرر السمة',
    clearAllVars: 'مسح كل المتغيرات',
    clearSearch: 'مسح البحث',
    filterCompName: 'تصفية حسب اسم المكون',
    filterVarName: 'تصفية حسب اسم المتغير',
    import: 'استيراد',
    export: 'تصدير',
    restore: 'إعادة التعيين إلى الافتراضي'
  },
  Image: {
    tipPrevious: '(→) الصورة السابقة',
    tipNext: '(←) الصورة التالية',
    tipCounterclockwise: 'عكس اتجاه عقارب الساعة',
    tipClockwise: 'اتجاه عقارب الساعة',
    tipZoomOut: 'تصغير',
    tipZoomIn: 'تكبير',
    tipDownload: 'تحميل',
    tipClose: 'إغلاق (Esc)',
    tipOriginalSize: 'تكبير إلى الحجم الأصلي'
  },
  Heatmap: {
    less: 'أقل',
    more: 'أكثر',
    monthFormat: 'MMM',
    weekdayFormat: 'eee'
  }
}

export default arEG
