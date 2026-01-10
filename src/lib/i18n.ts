import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      tabs: {
        all: 'All',
        local: 'Local',
        global: 'Global'
      },
      categories: {
        all: 'All',
        technology: 'Technology',
        business: 'Business',
        sports: 'Sports',
        gaming: 'Gaming',
        science: 'Science',
        education: 'Education',
        general: 'General'
      },
      search: {
        placeholder: 'Search news...'
      },
      loading: 'Loading news...',
      noResults: 'No results found',
      noNews: 'No news yet',
      loadMore: 'Loading more news...',
      refresh: 'Refresh'
    }
  },
  tr: {
    translation: {
      tabs: {
        all: 'Tümü',
        local: 'Türkiye',
        global: 'Dünya'
      },
      categories: {
        all: 'Tümü',
        technology: 'Teknoloji',
        business: 'Ekonomi',
        sports: 'Spor',
        gaming: 'Oyun',
        science: 'Bilim',
        education: 'Eğitim',
        general: 'Genel'
      },
      search: {
        placeholder: 'Haber ara...'
      },
      loading: 'Haberler yükleniyor...',
      noResults: 'Arama sonucu bulunamadı',
      noNews: 'Henüz haber yok',
      loadMore: 'Daha fazla haber yükleniyor...',
      refresh: 'Yenile'
    }
  },
  es: {
    translation: {
      tabs: {
        all: 'Todos',
        local: 'España',
        global: 'Mundo'
      },
      search: {
        placeholder: 'Buscar noticias...'
      },
      loading: 'Cargando noticias...',
      noResults: 'No se encontraron resultados',
      noNews: 'Aún no hay noticias',
      loadMore: 'Cargando más noticias...',
      refresh: 'Actualizar'
    }
  },
  fr: {
    translation: {
      tabs: {
        all: 'Tout',
        local: 'France',
        global: 'Monde'
      },
      search: {
        placeholder: 'Rechercher des nouvelles...'
      },
      loading: 'Chargement des nouvelles...',
      noResults: 'Aucun résultat trouvé',
      noNews: 'Pas encore de nouvelles',
      loadMore: 'Chargement de plus de nouvelles...',
      refresh: 'Actualiser'
    }
  },
  ar: {
    translation: {
      tabs: {
        all: 'الكل',
        local: 'محلي',
        global: 'عالمي'
      },
      search: {
        placeholder: 'ابحث عن الأخبار...'
      },
      loading: 'جاري تحميل الأخبار...',
      noResults: 'لم يتم العثور على نتائج',
      noNews: 'لا توجد أخبار بعد',
      loadMore: 'تحميل المزيد من الأخبار...',
      refresh: 'تحديث'
    }
  },
  zh: {
    translation: {
      tabs: {
        all: '全部',
        local: '本地',
        global: '全球'
      },
      search: {
        placeholder: '搜索新闻...'
      },
      loading: '正在加载新闻...',
      noResults: '未找到结果',
      noNews: '暂无新闻',
      loadMore: '加载更多新闻...',
      refresh: '刷新'
    }
  },
  ru: {
    translation: {
      tabs: {
        all: 'Все',
        local: 'Россия',
        global: 'Мир'
      },
      search: {
        placeholder: 'Поиск новостей...'
      },
      loading: 'Загрузка новостей...',
      noResults: 'Результаты не найдены',
      noNews: 'Пока нет новостей',
      loadMore: 'Загрузка дополнительных новостей...',
      refresh: 'Обновить'
    }
  },
  hi: {
    translation: {
      tabs: {
        all: 'सभी',
        local: 'भारत',
        global: 'विश्व'
      },
      search: {
        placeholder: 'समाचार खोजें...'
      },
      loading: 'समाचार लोड हो रहे हैं...',
      noResults: 'कोई परिणाम नहीं मिला',
      noNews: 'अभी तक कोई समाचार नहीं',
      loadMore: 'अधिक समाचार लोड हो रहे हैं...',
      refresh: 'ताज़ा करें'
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    },
    detection: {
      order: ['navigator', 'htmlTag'],
      caches: []
    }
  });

export default i18n;
