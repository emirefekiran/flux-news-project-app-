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
        business: 'Economy',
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
      categories: {
        all: 'Todos',
        technology: 'Tecnología',
        business: 'Economía',
        sports: 'Deportes',
        gaming: 'Videojuegos',
        science: 'Ciencia',
        education: 'Educación',
        general: 'General'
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
      categories: {
        all: 'Tout',
        technology: 'Technologie',
        business: 'Économie',
        sports: 'Sports',
        gaming: 'Jeux vidéo',
        science: 'Science',
        education: 'Éducation',
        general: 'Général'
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
  de: {
    translation: {
      tabs: {
        all: 'Alle',
        local: 'Deutschland',
        global: 'Welt'
      },
      categories: {
        all: 'Alle',
        technology: 'Technologie',
        business: 'Wirtschaft',
        sports: 'Sport',
        gaming: 'Spiele',
        science: 'Wissenschaft',
        education: 'Bildung',
        general: 'Allgemein'
      },
      search: {
        placeholder: 'Nachrichten suchen...'
      },
      loading: 'Nachrichten werden geladen...',
      noResults: 'Keine Ergebnisse gefunden',
      noNews: 'Noch keine Nachrichten',
      loadMore: 'Mehr Nachrichten laden...',
      refresh: 'Aktualisieren'
    }
  },
  ar: {
    translation: {
      tabs: {
        all: 'الكل',
        local: 'محلي',
        global: 'عالمي'
      },
      categories: {
        all: 'الكل',
        technology: 'تكنولوجيا',
        business: 'اقتصاد',
        sports: 'رياضة',
        gaming: 'ألعاب',
        science: 'علوم',
        education: 'تعليم',
        general: 'عام'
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
  ru: {
    translation: {
      tabs: {
        all: 'Все',
        local: 'Россия',
        global: 'Мир'
      },
      categories: {
        all: 'Все',
        technology: 'Технологии',
        business: 'Экономика',
        sports: 'Спорт',
        gaming: 'Игры',
        science: 'Наука',
        education: 'Образование',
        general: 'Общее'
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
  pt: {
    translation: {
      tabs: {
        all: 'Todos',
        local: 'Brasil',
        global: 'Mundo'
      },
      categories: {
        all: 'Todos',
        technology: 'Tecnologia',
        business: 'Economia',
        sports: 'Esportes',
        gaming: 'Jogos',
        science: 'Ciência',
        education: 'Educação',
        general: 'Geral'
      },
      search: {
        placeholder: 'Pesquisar notícias...'
      },
      loading: 'Carregando notícias...',
      noResults: 'Nenhum resultado encontrado',
      noNews: 'Ainda não há notícias',
      loadMore: 'Carregando mais notícias...',
      refresh: 'Atualizar'
    }
  },
  it: {
    translation: {
      tabs: {
        all: 'Tutti',
        local: 'Italia',
        global: 'Mondo'
      },
      categories: {
        all: 'Tutti',
        technology: 'Tecnologia',
        business: 'Economia',
        sports: 'Sport',
        gaming: 'Videogiochi',
        science: 'Scienza',
        education: 'Istruzione',
        general: 'Generale'
      },
      search: {
        placeholder: 'Cerca notizie...'
      },
      loading: 'Caricamento notizie...',
      noResults: 'Nessun risultato trovato',
      noNews: 'Ancora nessuna notizia',
      loadMore: 'Caricamento altre notizie...',
      refresh: 'Aggiorna'
    }
  },
  zh: {
    translation: {
      tabs: {
        all: '全部',
        local: '本地',
        global: '全球'
      },
      categories: {
        all: '全部',
        technology: '科技',
        business: '经济',
        sports: '体育',
        gaming: '游戏',
        science: '科学',
        education: '教育',
        general: '综合'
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
  hi: {
    translation: {
      tabs: {
        all: 'सभी',
        local: 'भारत',
        global: 'विश्व'
      },
      categories: {
        all: 'सभी',
        technology: 'प्रौद्योगिकी',
        business: 'अर्थव्यवस्था',
        sports: 'खेल',
        gaming: 'गेमिंग',
        science: 'विज्ञान',
        education: 'शिक्षा',
        general: 'सामान्य'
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
    fallbackLng: 'tr',
    interpolation: {
      escapeValue: false
    },
    detection: {
      order: ['navigator', 'htmlTag'],
      caches: []
    }
  });

export default i18n;