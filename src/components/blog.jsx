import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    // Mock blog posts data
    const mockPosts = [
      {
        id: 1,
        title: "Server 1.20.4 versiyasiga yangilandi!",
        excerpt: "Yangi xususiyatlar, bug fixlar va yaxshilanishlar bilan serverimiz eng so'nggi versiyaga yangilandi.",
        content: "Hurmatli o'yinchilar! Serverimiz muvaffaqiyatli ravishda Minecraft 1.20.4 versiyasiga yangilandi...",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=400&fit=crop",
        author: "Admin",
        date: new Date('2024-01-15'),
        category: "yangilik",
        tags: ["yangilik", "yangilanish", "minecraft"],
        likes: 127,
        comments: 23
      },
      {
        id: 2,
        title: "Yangi PvP turniri e'lon qilinadi!",
        excerpt: "Dam olish kunlarida ajoyib sovrinlar bilan PvP turniriga barcha o'yinchilar taklif etiladi.",
        content: "Hurmatli o'yinchilar! Yana bir qiziqarli tadbir - PvP turniri...",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=400&fit=crop",
        author: "Moderator",
        date: new Date('2024-01-12'),
        category: "tadbir",
        tags: ["pvp", "turnir", "tadbir"],
        likes: 89,
        comments: 31
      },
      {
        id: 3,
        title: "Yangi Building yarashuvida ishtirok eting!",
        excerpt: "Eng chiroyli va ijodiy binolarni qurish uchun yangi yarashuvda ishtirok eting va katta mukofotlar yutib oling.",
        content: "Building yarashuvimiz uchun qoidalar va sharoitlar...",
        image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=800&h=400&fit=crop",
        author: "BuildMaster",
        date: new Date('2024-01-10'),
        category: "yarashuvlar",
        tags: ["building", "yarashuvlar", "mukofot"],
        likes: 156,
        comments: 45
      },
      {
        id: 4,
        title: "Server qoidalari yangilandi",
        excerpt: "Barcha o'yinchilar uchun muhim: server qoidalari yangilandi va qo'shimcha qoidalar qo'shildi.",
        content: "Serverda tartib va tinchlikni saqlash uchun qoidalarimiz yangilandi...",
        image: "https://images.unsplash.com/photo-1551836022-8b2858c9c69b?w=800&h=400&fit=crop",
        author: "Admin",
        date: new Date('2024-01-08'),
        category: "qoidalar",
        tags: ["qoidalar", "server", "tartib"],
        likes: 73,
        comments: 12
      },
      {
        id: 5,
        title: "Yangi plugin: Custom Enchants qo'shildi",
        excerpt: "Servarga yangi Custom Enchants plugini qo'shildi. Endi qurollaringizni yanada kuchliroq qila olasiz!",
        content: "Custom Enchants plugini orqali yangi va noyob enchantmentlar...",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=400&fit=crop",
        author: "Developer",
        date: new Date('2024-01-05'),
        category: "yangilik",
        tags: ["plugin", "enchants", "yangilik"],
        likes: 203,
        comments: 67
      }
    ];
    
    setPosts(mockPosts);
    setLoading(false);
  };

  const categories = [
    { id: 'all', name: 'Barchasi', count: posts.length },
    { id: 'yangilik', name: 'Yangiliklar', count: posts.filter(p => p.category === 'yangilik').length },
    { id: 'tadbir', name: 'Tadbirlar', count: posts.filter(p => p.category === 'tadbir').length },
    { id: 'yarashuvlar', name: 'Yarashuvlar', count: posts.filter(p => p.category === 'yarashuvlar').length },
    { id: 'qoidalar', name: 'Qoidalar', count: posts.filter(p => p.category === 'qoidalar').length }
  ];

  const filteredPosts = selectedCategory === 'all' 
    ? posts 
    : posts.filter(post => post.category === selectedCategory);

  const formatDate = (date) => {
    return date.toLocaleDateString('uz-UZ', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getTimeAgo = (date) => {
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) return "Bugun";
    if (days === 1) return "Kecha";
    if (days < 7) return `${days} kun oldin`;
    if (days < 30) return `${Math.floor(days / 7)} hafta oldin`;
    return `${Math.floor(days / 30)} oy oldin`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="loading-spinner mx-auto mb-4"></div>
          <p className="text-gray-300 text-lg">Maqolalar yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
            📰 Server Blogi
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Eng so'nggi yangiliklar, tadbirlar va serverimiz haqidagi barcha ma'lumotlar
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-primary-500 text-white shadow-lg'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              {category.name}
              <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
                selectedCategory === category.id ? 'bg-primary-600' : 'bg-gray-700'
              }`}>
                {category.count}
              </span>
            </button>
          ))}
        </div>

        {/* Featured Post */}
        {filteredPosts.length > 0 && (
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-6 text-primary-400">🔥 Asosiy Maqola</h2>
            <div className="card card-hover overflow-hidden">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="relative">
                  <img 
                    src={filteredPosts[0].image} 
                    alt={filteredPosts[0].title}
                    className="w-full h-64 md:h-full object-cover rounded-lg"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {filteredPosts[0].category}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col justify-center">
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white">
                    {filteredPosts[0].title}
                  </h3>
                  <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                    {filteredPosts[0].excerpt}
                  </p>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <span>{filteredPosts[0].author}</span>
                      <span>•</span>
                      <span>{getTimeAgo(filteredPosts[0].date)}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                        </svg>
                        {filteredPosts[0].likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" />
                        </svg>
                        {filteredPosts[0].comments}
                      </span>
                    </div>
                  </div>
                  <button className="btn-primary self-start">
                    To'liq O'qish
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.slice(1).map((post) => (
            <article key={post.id} className="card card-hover group">
              <div className="relative mb-4 overflow-hidden rounded-lg">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-primary-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    {post.category}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-white group-hover:text-primary-400 transition-colors duration-300">
                  {post.title}
                </h3>
                
                <p className="text-gray-400 text-sm leading-relaxed">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center gap-2">
                    <span>{post.author}</span>
                    <span>•</span>
                    <span>{getTimeAgo(post.date)}</span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                      </svg>
                      {post.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" />
                      </svg>
                      {post.comments}
                    </span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 pt-2">
                  {post.tags.map((tag, index) => (
                    <span 
                      key={index}
                      className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                
                <button className="w-full mt-4 bg-gray-700 hover:bg-primary-500 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300">
                  Batafsil O'qish
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-2xl font-bold mb-2 text-gray-400">Maqolalar topilmadi</h3>
            <p className="text-gray-500">Tanlangan kategoriya bo'yicha hech qanday maqola mavjud emas.</p>
          </div>
        )}

        {/* Newsletter */}
        <div className="mt-20 card bg-gradient-to-r from-primary-600 to-primary-800 text-center">
          <h3 className="text-2xl font-bold mb-4">📧 Yangiliklar obunasi</h3>
          <p className="text-lg mb-6 opacity-90">
            Eng so'nggi yangiliklar va tadbirlar haqida birinchi bo'lib xabar oling!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Email manzilingiz..."
              className="flex-1 px-4 py-3 rounded-lg bg-white/20 backdrop-blur text-white placeholder-white/70 border border-white/30 focus:border-white focus:outline-none"
            />
            <button className="bg-white text-primary-600 font-bold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors">
              Obuna Bo'lish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
