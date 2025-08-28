import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminPanel = () => {
  const { user, isAdmin, isModerator } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newPost, setNewPost] = useState({
    title: '',
    description: '',
    image: ''
  });

  const API_BASE = 'https://68add6e9a0b85b2f2cf4d20e.mockapi.io/EpicMinePost';

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    if (!isAdmin() && !isModerator()) {
      navigate('/');
      return;
    }

    fetchData();
  }, [user, navigate]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [postsRes, usersRes] = await Promise.all([
        fetch(`${API_BASE}/post`),
        fetch(`${API_BASE}/foydalanuvchi`)
      ]);
      
      const postsData = await postsRes.json();
      const usersData = await usersRes.json();
      
      setPosts(postsData.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
      setUsers(usersData.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    } catch (error) {
      console.error('Error fetching data:', error);
    }
    setLoading(false);
  };

  const createPost = async () => {
    if (!newPost.title || !newPost.description) {
      alert('Sarlavha va tavsif majburiy');
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/post`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...newPost,
          createdAt: new Date().toISOString(),
          author: user.nickname || user.firstName,
          authorId: user.id,
          likes: 0,
          commentCount: 0,
          comments: []
        }),
      });

      if (response.ok) {
        setNewPost({ title: '', description: '', image: '' });
        fetchData();
        alert('Maqola muvaffaqiyatli yaratildi!');
      }
    } catch (error) {
      console.error('Error creating post:', error);
      alert('Maqola yaratishda xatolik yuz berdi');
    }
  };

  const deletePost = async (postId) => {
    if (!confirm('Maqolani o\'chirmoqchimisiz?')) return;

    try {
      await fetch(`${API_BASE}/post/${postId}`, {
        method: 'DELETE',
      });
      fetchData();
      alert('Maqola o\'chirildi');
    } catch (error) {
      console.error('Error deleting post:', error);
    }
  };

  const toggleUserStatus = async (userId) => {
    const targetUser = users.find(u => u.id === userId);
    if (!targetUser) return;

    try {
      await fetch(`${API_BASE}/foydalanuvchi/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...targetUser,
          isActive: !targetUser.isActive
        }),
      });
      fetchData();
      alert(`Foydalanuvchi ${targetUser.isActive ? 'bloklandi' : 'blokdan chiqarildi'}`);
    } catch (error) {
      console.error('Error updating user status:', error);
    }
  };

  if (!user || (!isAdmin() && !isModerator())) {
    return (
      <div className="min-h-screen bg-epic-dark flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-6">🚫</div>
          <h2 className="text-2xl font-bold text-white mb-4">Kirish taqiqlangan</h2>
          <p className="text-gray-400">Admin panelga kirishga ruxsatingiz yo'q</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: '📊' },
    { id: 'posts', name: 'Maqolalar', icon: '📝' },
    { id: 'users', name: 'Foydalanuvchilar', icon: '👥' },
    { id: 'settings', name: 'Sozlamalar', icon: '⚙️' }
  ];

  return (
    <div className="min-h-screen bg-epic-dark">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-epic-darker border-r border-epic-gray">
          <div className="p-6">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-10 h-10 bg-epic-yellow rounded-lg flex items-center justify-center">
                <span className="text-lg font-bold text-epic-darker">A</span>
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">Admin Panel</h2>
                <p className="text-sm text-gray-400">{user.nickname || user.firstName}</p>
              </div>
            </div>

            <nav className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-epic-yellow text-epic-darker'
                      : 'text-gray-300 hover:bg-epic-gray hover:text-white'
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.name}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="absolute bottom-6 left-6 right-6">
            <button
              onClick={() => navigate('/')}
              className="w-full px-4 py-2 bg-epic-gray text-white rounded-lg hover:bg-epic-gray-light transition-all duration-200"
            >
              ← Saytga qaytish
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          {loading && (
            <div className="text-center py-12">
              <div className="loading-spinner mx-auto mb-4"></div>
              <p className="text-gray-400">Ma'lumotlar yuklanmoqda...</p>
            </div>
          )}

          {/* Dashboard */}
          {activeTab === 'dashboard' && (
            <div>
              <h1 className="text-3xl font-bold text-white mb-8">Dashboard</h1>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-sm">Jami maqolalar</p>
                      <p className="text-2xl font-bold text-white">{posts.length}</p>
                    </div>
                    <div className="text-3xl">📝</div>
                  </div>
                </div>

                <div className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-sm">Foydalanuvchilar</p>
                      <p className="text-2xl font-bold text-white">{users.length}</p>
                    </div>
                    <div className="text-3xl">👥</div>
                  </div>
                </div>

                <div className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-sm">Faol foydalanuvchilar</p>
                      <p className="text-2xl font-bold text-white">{users.filter(u => u.isActive).length}</p>
                    </div>
                    <div className="text-3xl">✅</div>
                  </div>
                </div>

                <div className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-sm">Jami like'lar</p>
                      <p className="text-2xl font-bold text-white">{posts.reduce((sum, post) => sum + (post.likes || 0), 0)}</p>
                    </div>
                    <div className="text-3xl">❤️</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Posts */}
                <div className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light">
                  <h3 className="text-xl font-bold text-white mb-4">So'nggi maqolalar</h3>
                  <div className="space-y-3">
                    {posts.slice(0, 5).map((post) => (
                      <div key={post.id} className="flex items-center justify-between p-3 bg-epic-darker rounded-lg">
                        <div>
                          <p className="text-white font-medium truncate">{post.title}</p>
                          <p className="text-sm text-gray-400">{post.likes || 0} like • {post.commentCount || 0} izoh</p>
                        </div>
                        <button
                          onClick={() => deletePost(post.id)}
                          className="text-red-400 hover:text-red-300"
                        >
                          🗑️
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Users */}
                <div className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light">
                  <h3 className="text-xl font-bold text-white mb-4">Yangi foydalanuvchilar</h3>
                  <div className="space-y-3">
                    {users.slice(0, 5).map((user) => (
                      <div key={user.id} className="flex items-center justify-between p-3 bg-epic-darker rounded-lg">
                        <div className="flex items-center space-x-3">
                          <img
                            src={user.avatar || `https://crafatar.com/avatars/${user.nickname}?overlay`}
                            alt={user.nickname}
                            className="w-8 h-8 rounded-lg"
                            onError={(e) => {
                              e.target.src = `https://ui-avatars.com/api/?name=${user.nickname}&background=FFD700&color=0D1117&size=32`;
                            }}
                          />
                          <div>
                            <p className="text-white font-medium">{user.nickname}</p>
                            <p className="text-sm text-gray-400">{user.email}</p>
                          </div>
                        </div>
                        <div className={`w-3 h-3 rounded-full ${user.isActive ? 'bg-green-500' : 'bg-red-500'}`}></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Posts Management */}
          {activeTab === 'posts' && (
            <div>
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold text-white">Maqolalar</h1>
              </div>

              {/* Create Post Form */}
              <div className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Yangi maqola yaratish</h3>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Maqola sarlavhasi"
                    value={newPost.title}
                    onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                    className="w-full px-4 py-3 bg-epic-darker border border-epic-gray-light rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-epic-yellow focus:border-transparent"
                  />
                  <textarea
                    placeholder="Maqola tavsifi"
                    value={newPost.description}
                    onChange={(e) => setNewPost({...newPost, description: e.target.value})}
                    rows="4"
                    className="w-full px-4 py-3 bg-epic-darker border border-epic-gray-light rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-epic-yellow focus:border-transparent resize-none"
                  />
                  <input
                    type="text"
                    placeholder="Rasm URL (ixtiyoriy)"
                    value={newPost.image}
                    onChange={(e) => setNewPost({...newPost, image: e.target.value})}
                    className="w-full px-4 py-3 bg-epic-darker border border-epic-gray-light rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-epic-yellow focus:border-transparent"
                  />
                  <button
                    onClick={createPost}
                    className="px-6 py-3 bg-epic-yellow text-epic-darker rounded-lg font-semibold hover:bg-epic-yellow-light transition-all duration-200"
                  >
                    Maqola yaratish
                  </button>
                </div>
              </div>

              {/* Posts List */}
              <div className="grid grid-cols-1 gap-6">
                {posts.map((post) => (
                  <div key={post.id} className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-white mb-2">{post.title}</h3>
                        <p className="text-gray-300 mb-4">{post.description}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-400">
                          <span>❤️ {post.likes || 0}</span>
                          <span>💬 {post.commentCount || 0}</span>
                          <span>📅 {new Date(post.createdAt).toLocaleDateString('uz-UZ')}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => deletePost(post.id)}
                        className="ml-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all duration-200"
                      >
                        O'chirish
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Users Management */}
          {activeTab === 'users' && (
            <div>
              <h1 className="text-3xl font-bold text-white mb-8">Foydalanuvchilar</h1>
              
              <div className="bg-epic-gray rounded-xl border border-epic-gray-light overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-epic-darker">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Foydalanuvchi</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Email</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Ro'yxatdan o'tgan</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Holat</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Harakatlar</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-epic-gray-light">
                      {users.map((user) => (
                        <tr key={user.id} className="hover:bg-epic-darker/50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <img
                                src={user.avatar || `https://crafatar.com/avatars/${user.nickname}?overlay`}
                                alt={user.nickname}
                                className="w-10 h-10 rounded-lg mr-3"
                                onError={(e) => {
                                  e.target.src = `https://ui-avatars.com/api/?name=${user.nickname}&background=FFD700&color=0D1117&size=40`;
                                }}
                              />
                              <div>
                                <div className="text-sm font-medium text-white">{user.nickname}</div>
                                <div className="text-sm text-gray-400">{user.firstName} {user.lastName}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{user.email}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                            {new Date(user.createdAt).toLocaleDateString('uz-UZ')}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              user.isActive 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-red-100 text-red-800'
                            }`}>
                              {user.isActive ? 'Faol' : 'Bloklangan'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <button
                              onClick={() => toggleUserStatus(user.id)}
                              className={`px-3 py-1 rounded-lg font-medium transition-all duration-200 ${
                                user.isActive
                                  ? 'bg-red-500 text-white hover:bg-red-600'
                                  : 'bg-green-500 text-white hover:bg-green-600'
                              }`}
                            >
                              {user.isActive ? 'Bloklash' : 'Faollashtirish'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Settings */}
          {activeTab === 'settings' && (
            <div>
              <h1 className="text-3xl font-bold text-white mb-8">Sozlamalar</h1>
              <div className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light">
                <p className="text-gray-400">Sozlamalar bo'limi ishlab chiqilmoqda...</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
