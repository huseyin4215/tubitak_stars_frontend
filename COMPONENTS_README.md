# Yeni Bileşenler ve Özellikler

Bu dokümantasyon, projeye eklenen yeni bileşenleri ve özellikleri açıklamaktadır.

## 📝 Yorum Sistemi

### CommentCard
Tek bir yorumu görüntülemek için kullanılan bileşen.

**Özellikler:**
- Yorum içeriği ve yazar bilgileri
- Beğeni butonu ve sayacı
- Yanıtla butonu
- Zaman damgası formatlaması

**Kullanım:**
```tsx
import CommentCard from '../components/CommentCard';

<CommentCard
  comment={comment}
  onLike={(commentId) => console.log('Like comment:', commentId)}
  onReply={(commentId) => console.log('Reply to comment:', commentId)}
/>
```

### CommentsSection
Yorum listesi ve yeni yorum ekleme formu.

**Özellikler:**
- Yorum listesi görüntüleme
- Yeni yorum ekleme formu
- Boş durum mesajı
- Klavye uyumlu tasarım

**Kullanım:**
```tsx
import CommentsSection from '../components/CommentsSection';

<CommentsSection
  comments={comments}
  onAddComment={(content) => console.log('Add comment:', content)}
  onLikeComment={(commentId) => console.log('Like comment:', commentId)}
  onReplyComment={(commentId) => console.log('Reply to comment:', commentId)}
/>
```

## 📎 Belge Ekleme Sistemi

### DocumentAttachment
Tek bir belge ekindini görüntülemek için kullanılan bileşen.

**Özellikler:**
- Dosya türüne göre ikon gösterimi
- Dosya boyutu formatlaması
- Kaldırma butonu
- Dosya bilgilerini görüntüleme

**Kullanım:**
```tsx
import DocumentAttachment from '../components/DocumentAttachment';

<DocumentAttachment
  attachment={attachment}
  onRemove={(attachmentId) => console.log('Remove attachment:', attachmentId)}
  onPress={(attachment) => console.log('Open attachment:', attachment)}
/>
```

### DocumentPicker
Belge ekleme ve yönetimi için kullanılan bileşen.

**Özellikler:**
- Kamera, galeri, PDF, Word desteği
- Maksimum dosya sayısı sınırı
- Modal tabanlı seçim arayüzü
- Dosya türüne göre simgeler

**Kullanım:**
```tsx
import DocumentPicker from '../components/DocumentPicker';

<DocumentPicker
  attachments={attachments}
  onAttachmentsChange={(newAttachments) => setAttachments(newAttachments)}
  maxAttachments={5}
/>
```

## 👤 Kullanıcı Bileşenleri

### UserListItem
Kullanıcı listelerinde (takipçi/takip edilenler) kullanılan kompakt kullanıcı kartı.

**Özellikler:**
- Kullanıcı bilgileri (avatar, isim, bio)
- Takip et/takiptesin butonu
- İstatistikler (takipçi, paylaşım sayısı)
- Tıklanabilir kullanıcı profili
- FlatList optimize edilmiş

**Kullanım:**
```tsx
import UserListItem from '../components/UserListItem';

<UserListItem
  user={user}
  onPress={(user) => console.log('User pressed:', user.name)}
  onFollow={(userId, isFollowing) => console.log('Follow:', isFollowing)}
  isFollowing={false}
  showFollowButton={true}
/>
```

### UserCard
Arama sonuçlarında kullanıcıları görüntülemek için kullanılan bileşen.

**Özellikler:**
- Kullanıcı profil bilgileri
- Takip et/takip ediliyor butonu
- Mesaj gönderme butonu
- İstatistik gösterimi

**Kullanım:**
```tsx
import UserCard from '../components/UserCard';

<UserCard
  user={user}
  onPress={(user) => console.log('View profile:', user.name)}
  onFollow={(userId) => console.log('Follow user:', userId)}
  showFollowButton={true}
  isFollowing={false}
/>
```

## 📄 Not Kartları

### NoteCard
Arama sonuçlarında notları görüntülemek için kullanılan bileşen.

**Özellikler:**
- Not başlığı ve içeriği
- Yazar bilgileri ve zaman damgası
- Beğeni, kaydetme, paylaşma butonları
- Ders etiketi

**Kullanım:**
```tsx
import NoteCard from '../components/NoteCard';

<NoteCard
  post={post}
  onPress={(post) => console.log('View post:', post.title)}
  onLike={(postId) => console.log('Like post:', postId)}
  onSave={(postId) => console.log('Save post:', postId)}
  onShare={(postId) => console.log('Share post:', postId)}
/>
```

### SearchResultsList
Arama sonuçlarını görüntülemek için kullanılan bileşen.

**Özellikler:**
- Kullanıcı ve not kartlarını birleştirir
- Boş durum mesajı
- Esnek olay yönetimi

**Kullanım:**
```tsx
import SearchResultsList from '../components/SearchResultsList';

<SearchResultsList
  results={searchResults}
  onUserPress={(user) => console.log('View user:', user.name)}
  onPostPress={(post) => console.log('View post:', post.title)}
  onUserFollow={(userId) => console.log('Follow user:', userId)}
  onPostLike={(postId) => console.log('Like post:', postId)}
  onPostSave={(postId) => console.log('Save post:', postId)}
  onPostShare={(postId) => console.log('Share post:', postId)}
/>
```

## 🖥️ Ekranlar

### EditProfileScreen
Profil düzenleme ekranı.

**Özellikler:**
- Kişisel bilgi düzenleme
- Profil fotoğrafı değiştirme
- Form validasyonu
- Kaydetme ve iptal işlemleri

**Kullanım:**
```tsx
import EditProfileScreen from '../screens/EditProfileScreen';

<EditProfileScreen
  user={user}
  onSave={async (data) => {
    // Profil kaydetme işlemi
    return true;
  }}
  onCancel={() => navigation.goBack()}
/>
```

### ForgotPasswordScreen
Şifre sıfırlama e-postası gönderme ekranı.

**Özellikler:**
- E-posta doğrulama
- E-posta gönderme simülasyonu
- Adım adım rehberlik
- Şifre sıfırlama ekranına yönlendirme

**Kullanım:**
```tsx
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';

<ForgotPasswordScreen
  onBack={() => navigation.goBack()}
  onResetPassword={async (email) => {
    // E-posta gönderme işlemi
    return true;
  }}
  onNavigateToReset={(email) => {
    // Şifre sıfırlama ekranına yönlendirme
  }}
/>
```

### ResetPasswordScreen
Yeni şifre belirleme ekranı.

**Özellikler:**
- Güçlü şifre validasyonu
- Şifre eşleşme kontrolü
- Gerçek zamanlı şifre güçlülük göstergesi
- Şifre görünürlük toggle'ı

**Kullanım:**
```tsx
import ResetPasswordScreen from '../screens/ResetPasswordScreen';

<ResetPasswordScreen
  email="user@example.com"
  onBack={() => navigation.goBack()}
  onResetPassword={async (password, confirmPassword) => {
    // Şifre sıfırlama işlemi
    return true;
  }}
/>
```

### PasswordResetDemo
Şifre sıfırlama akışını test etmek için demo ekranı.

**Özellikler:**
- Tüm şifre sıfırlama akışını test etme
- Gerçekçi simülasyon
- Kolay navigasyon

**Kullanım:**
```tsx
import PasswordResetDemo from '../screens/PasswordResetDemo';

<PasswordResetDemo />
```

### PostDetailScreen
Not detay ekranı.

**Özellikler:**
- Not içeriğini tam görüntüleme
- Yorum sistemi entegrasyonu
- Beğeni, kaydetme, paylaşma işlemleri
- Yazar bilgileri

**Kullanım:**
```tsx
import PostDetailScreen from '../screens/PostDetailScreen';

<PostDetailScreen
  post={post}
  onBack={() => navigation.goBack()}
  onLike={(postId) => console.log('Like post:', postId)}
  onSave={(postId) => console.log('Save post:', postId)}
  onShare={(postId) => console.log('Share post:', postId)}
/>
```

### CreatePostScreen (Gelişmiş)
Gelişmiş not ekleme ekranı.

**Özellikler:**
- Başlık ve içerik girişi
- Ders seçimi (dropdown ile)
- Kamera ve galeri entegrasyonu
- PDF, Word belge ekleme
- Resim yönetimi (ekleme/kaldırma)
- Form validasyonu
- Modal tabanlı seçim arayüzleri

**Kullanım:**
```tsx
import CreatePostScreen from '../screens/CreatePostScreen';

<CreatePostScreen
  navigation={{
    goBack: () => navigation.goBack(),
  }}
/>
```

### CreatePostDemo
Not ekleme özelliklerini test etmek için demo ekranı.

**Özellikler:**
- Tüm not ekleme özelliklerini test etme
- Özellik listesi görüntüleme
- Kolay navigasyon

**Kullanım:**
```tsx
import CreatePostDemo from '../screens/CreatePostDemo';

<CreatePostDemo />
```

### UserListScreen
Takipçi ve takip edilenler listesi ekranı.

**Özellikler:**
- Takipçi/takip edilenler listesi
- Arama özelliği
- Takip et/takipten çık işlemleri
- Kullanıcı sayısı gösterimi
- Pull-to-refresh
- Büyük listeler için optimize edilmiş (FlatList)
- Boş durum mesajları

**Kullanım:**
```tsx
import UserListScreen from '../screens/UserListScreen';

<UserListScreen
  type="followers" // veya "following"
  userId={currentUser.id}
  onBack={() => navigation.goBack()}
  onUserPress={(user) => console.log('Navigate to:', user.name)}
/>
```

### SharePostScreen
Sosyal medya platformlarında paylaşım ekranı.

**Özellikler:**
- Çoklu platform desteği (WhatsApp, Twitter, Facebook, LinkedIn, Telegram, E-posta)
- Özel mesaj ekleme
- Link kopyalama
- Post önizleme
- Native paylaşım desteği

**Desteklenen Platformlar:**
- WhatsApp
- Twitter (X)
- Facebook
- LinkedIn
- Telegram
- E-posta

**Kullanım:**
```tsx
import SharePostScreen from '../screens/SharePostScreen';

<SharePostScreen
  post={post}
  onBack={() => navigation.goBack()}
/>
```

## 🔧 Güncellenmiş Ekranlar

### CreatePostScreen
- Belge ekleme özelliği eklendi
- DocumentPicker bileşeni entegre edildi
- CreatePostData tipi güncellendi

### ProfileScreen
- Profil düzenleme özelliği eklendi
- Not oluşturma butonu entegrasyonu
- Profil bilgileri optimize edildi (daha kompakt tasarım)
- EditProfileScreen ve CreatePostScreen entegrasyonu
- UserListScreen entegrasyonu (takipçi/takip edilenler)
- PostDetailScreen entegrasyonu (post kartlarına tıklama)
- Takipçi/takip butonlarına tıklama ile liste görüntüleme
- Post kartlarına tıklama ile detay sayfası açılma
- Dinamik kullanıcı verisi güncelleme

### ExploreScreen
- Arama sonuçları görüntüleme
- UserCard ve NoteCard entegrasyonu
- Arama durumu yönetimi

### HomeFeedScreen
- PostDetailScreen entegrasyonu
- SharePostScreen entegrasyonu
- Post tıklama ile detay görüntüleme
- Yorum butonu ile detay sayfasına yönlendirme
- Paylaşma butonu ile paylaşım sayfasına yönlendirme
- Event propagation yönetimi

## 📊 Yeni Tipler

### DocumentAttachment
```typescript
interface DocumentAttachment {
  id: string;
  name: string;
  type: 'image' | 'pdf' | 'word' | 'other';
  uri: string;
  size: number;
  mimeType: string;
}
```

### SearchResult
```typescript
interface SearchResult {
  id: string;
  type: 'user' | 'post';
  title: string;
  subtitle: string;
  image?: string;
  metadata?: {
    course?: string;
    likes?: number;
    comments?: number;
    followers?: number;
    posts?: number;
  };
  user?: User;
  post?: Post;
}
```

### EditProfileData
```typescript
interface EditProfileData {
  name: string;
  bio?: string;
  university?: string;
  class?: string;
  year?: number;
  avatar?: string;
}
```

## 🎨 Tasarım Özellikleri

- **Tutarlı Renk Paleti**: Tüm bileşenler mevcut tema sistemini kullanır
- **Responsive Tasarım**: Farklı ekran boyutlarına uyumlu
- **Accessibility**: Erişilebilirlik standartlarına uygun
- **Modern UI**: Güncel tasarım trendlerini takip eder
- **Türkçe Dil Desteği**: Tüm metinler Türkçe

## 🔙 Android Geri Tuşu Yönetimi

Tüm sayfalarda Android geri tuşu desteği eklenmiştir:

### ProfileScreen
```tsx
useEffect(() => {
  const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
    if (showPostDetail) {
      handleBackFromPostDetail();
      return true; // Event'i consume et
    }
    if (showUserList) {
      handleBackFromUserList();
      return true;
    }
    if (showCreatePost) {
      handleBackFromCreatePost();
      return true;
    }
    if (showEditProfile) {
      handleCancelEdit();
      return true;
    }
    return false; // Default geri davranışı
  });

  return () => backHandler.remove();
}, [showPostDetail, showUserList, showCreatePost, showEditProfile]);
```

### ExploreScreen
```tsx
const resetToDefault = () => {
  setShowSearchResults(false);
  setSearchResults([]);
  setSearchQuery('');
  setSelectedTag(null);
};

useEffect(() => {
  const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
    if (showSearchResults) {
      resetToDefault();
      return true;
    }
    return false;
  });

  return () => backHandler.remove();
}, [showSearchResults]);
```

### HomeFeedScreen
```tsx
useEffect(() => {
  const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
    if (showPostDetail) {
      handleBackFromDetail();
      return true;
    }
    if (showShareScreen) {
      handleBackFromShare();
      return true;
    }
    return false;
  });

  return () => backHandler.remove();
}, [showPostDetail, showShareScreen]);
```

**Davranışlar:**
- Profil sayfasında: Alt sayfalardan profil default'a döner
- Arama sayfasında: Arama sonuçlarından keşfet default'a döner
- Ana sayfada: Detay sayfalarından ana sayfa default'a döner
- Her sayfa kendi state'ini yönetir
- Event cleanup için useEffect return kullanılır

## 🚀 Gelecek Geliştirmeler

- Gerçek API entegrasyonu
- Dosya yükleme ve indirme
- Push bildirimleri
- Offline destek
- Gelişmiş arama filtreleri
- Sosyal özellikler (takip, mesajlaşma)

## 📱 Kullanım Örnekleri

### Not Oluşturma
```tsx
// CreatePostScreen'de gelişmiş not ekleme
const [formData, setFormData] = useState({
  title: '',
  content: '',
  course: '',
  images: [],
  documents: [],
});

// Ders seçimi
<TouchableOpacity onPress={() => setShowCourseDropdown(true)}>
  <Text>{formData.course || 'Ders seçin'}</Text>
</TouchableOpacity>

// Resim ekleme
<TouchableOpacity onPress={() => setShowImagePicker(true)}>
  <Text>+ Resim Ekle</Text>
</TouchableOpacity>

// Belge ekleme
<DocumentPicker
  attachments={formData.documents || []}
  onAttachmentsChange={(documents) => 
    setFormData(prev => ({ ...prev, documents }))
  }
  maxAttachments={5}
/>
```

### Arama Yapma
```tsx
// ExploreScreen'de arama sonuçları
{showSearchResults ? (
  <SearchResultsList
    results={searchResults}
    onUserPress={handleUserPress}
    onPostPress={handlePostPress}
    onUserFollow={handleUserFollow}
    onPostLike={handlePostLike}
    onPostSave={handlePostSave}
    onPostShare={handlePostShare}
  />
) : (
  // Normal keşfet içeriği
)}
```

### Profil Düzenleme
```tsx
// ProfileScreen'de profil düzenleme
const handleEditProfile = () => {
  setShowEditProfile(true);
};

{showEditProfile ? (
  <EditProfileScreen
    user={user}
    onSave={handleSaveProfile}
    onCancel={handleCancelEdit}
  />
) : (
  // Normal profil görünümü
)}
```

### Şifre Sıfırlama
```tsx
// LoginScreen'de şifre sıfırlama
const handleForgotPassword = () => {
  setShowForgotPassword(true);
};

{showForgotPassword ? (
  <ForgotPasswordScreen
    onBack={() => setShowForgotPassword(false)}
    onResetPassword={handleResetPassword}
    onNavigateToReset={(email) => {
      setResetEmail(email);
      setShowResetPassword(true);
    }}
  />
) : (
  // Normal giriş formu
)}
```

### Paylaşım
```tsx
// Herhangi bir ekranda paylaşım
const [showShareScreen, setShowShareScreen] = useState(false);

const handleShare = (post: Post) => {
  setSelectedPost(post);
  setShowShareScreen(true);
};

{showShareScreen ? (
  <SharePostScreen
    post={selectedPost}
    onBack={() => setShowShareScreen(false)}
  />
) : (
  // Normal içerik
)}
```

### Ana Sayfada Post Etkileşimleri
```tsx
// HomeFeedScreen'de post etkileşimleri
const [selectedPost, setSelectedPost] = useState<Post | null>(null);
const [showPostDetail, setShowPostDetail] = useState(false);
const [showShareScreen, setShowShareScreen] = useState(false);

// Post'a tıklama
const handlePostPress = (post: Post) => {
  setSelectedPost(post);
  setShowPostDetail(true);
};

// Yorum butonu
const handleComment = (post: Post) => {
  setSelectedPost(post);
  setShowPostDetail(true); // Detay sayfasında yorumlar var
};

// Paylaşma butonu
const handleShare = (post: Post) => {
  setSelectedPost(post);
  setShowShareScreen(true);
};

// Event propagation yönetimi
<TouchableOpacity 
  style={styles.actionButton}
  onPress={(e) => {
    e.stopPropagation(); // Post'un tıklanmasını engellemek için
    handleComment(item);
  }}
>
  <Text>💬 {item.comments}</Text>
</TouchableOpacity>
```

### Profilde Takipçi/Takip Listesi
```tsx
// ProfileScreen'de takipçi/takip yönetimi
const [showUserList, setShowUserList] = useState<'followers' | 'following' | null>(null);

// Takipçilere tıklama
<TouchableOpacity onPress={() => setShowUserList('followers')}>
  <Text>{user.followers}</Text>
  <Text>Takipçi</Text>
</TouchableOpacity>

// Takip edilenlere tıklama
<TouchableOpacity onPress={() => setShowUserList('following')}>
  <Text>{user.following}</Text>
  <Text>Takip</Text>
</TouchableOpacity>

// Liste gösterimi
{showUserList && (
  <UserListScreen
    type={showUserList}
    userId={user.id}
    onBack={() => setShowUserList(null)}
    onUserPress={(selectedUser) => {
      // Kullanıcı profiline git
    }}
  />
)}
```

### Profilde Post Kartlarına Tıklama
```tsx
// ProfileScreen'de post kartları
const [selectedPost, setSelectedPost] = useState<Post | null>(null);
const [showPostDetail, setShowPostDetail] = useState(false);

// Post kartını render et
const renderPost = (post: Post) => (
  <TouchableOpacity 
    onPress={() => {
      setSelectedPost(post);
      setShowPostDetail(true);
    }}
    activeOpacity={0.8}
  >
    <Text>{post.title}</Text>
    <Text>{post.content}</Text>
  </TouchableOpacity>
);

// Detay sayfası gösterimi
{showPostDetail && selectedPost && (
  <PostDetailScreen
    post={selectedPost}
    onBack={() => {
      setShowPostDetail(false);
      setSelectedPost(null);
    }}
  />
)}
```

Bu bileşenler, uygulamanızın işlevselliğini önemli ölçüde artıracak ve kullanıcı deneyimini geliştirecektir.
