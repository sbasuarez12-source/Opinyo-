import React, { useState, useEffect, useMemo } from 'react';
import { Routes, Route, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useAuth, useOpinions } from './contexts';
import { UserRole, Opinion, OpinionCategory, AppNotification } from './types';
import { 
  APP_NAME, CATEGORIES_CONFIG, HomeIcon, DocumentTextIcon, BellIcon, UserCircleIcon, 
  ArrowPathIcon, LightBulbIcon, EyeIcon, PencilSquareIcon, ArrowUturnLeftIcon, HandThumbUpIcon, ChatBubbleOvalLeftEllipsisIcon, PaperAirplaneIcon
} from './constants';
import { 
  Button, Modal, LoadingSpinner, Input, TextArea, Select, Alert,
  OpinionCard, OpinionForm, StudentBottomNav, AdminHeader, AdminStatCard,
  AdminOpinionRow, AdminResponseForm, CategoryTag, CommentCard
} from './components';
import { summarizeOpinionsForAdmin, isGeminiAvailable } from './services/geminiService';


// --- Login Page ---
const LoginPage: React.FC = () => {
  const { setCurrentUserRole } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (role: UserRole) => {
    setCurrentUserRole(role);
    if (role === UserRole.STUDENT) navigate('/student/feed');
    if (role === UserRole.ADMIN) navigate('/admin/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-primary-light via-primary to-primary-dark p-4">
      <div className="bg-white p-8 sm:p-12 rounded-xl shadow-2xl text-center w-full max-w-md">
        <LightBulbIcon className="w-20 h-20 text-primary mx-auto mb-6"/>
        <h1 className="text-4xl font-bold text-secondary-dark mb-3">{APP_NAME}</h1>
        <p className="text-gray-600 mb-8">Tu opinión, tu voz.</p>
        <div className="space-y-4">
          <Button onClick={() => handleLogin(UserRole.STUDENT)} className="w-full text-lg" size="lg" variant="primary">
            Ingresar como Estudiante
          </Button>
          <Button onClick={() => handleLogin(UserRole.ADMIN)} className="w-full text-lg" size="lg" variant="secondary">
            Ingresar como Directivo
          </Button>
        </div>
        <p className="text-xs text-gray-400 mt-10">Un canal de comunicación transparente y bidireccional.</p>
      </div>
    </div>
  );
};


// --- Student Pages ---

const StudentFeedPage: React.FC = () => {
  const { opinions } = useOpinions();
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState<'recent' | 'popular'>('recent');

  const sortedOpinions = useMemo(() => {
    let sorted = [...opinions];
    if (sortBy === 'recent') {
      sorted.sort((a, b) => b.timestamp - a.timestamp);
    } else {
      sorted.sort((a, b) => b.supports - a.supports);
    }
    return sorted;
  }, [opinions, sortBy]);

  return (
    <div className="p-4 pb-24"> {/* Padding bottom for nav */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-secondary-dark">Opiniones</h2>
        <Select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value as 'recent' | 'popular')}
            options={[{value: 'recent', label: 'Más Recientes'}, {value: 'popular', label: 'Más Populares'}]}
            className="w-40 text-sm py-1.5 rounded-md"
        />
      </div>
      {sortedOpinions.length === 0 && <p className="text-gray-500 text-center py-10">No hay opiniones publicadas todavía. ¡Sé el primero!</p>}
      {sortedOpinions.map(op => (
        <OpinionCard key={op.id} opinion={op} onSelect={(id) => navigate(`/student/opinion/${id}`)} />
      ))}
    </div>
  );
};

const OpinionDetailPage: React.FC = () => {
    const { opinionId } = useParams<{ opinionId: string }>();
    const { getOpinionById, supportOpinion, addCommentToOpinion } = useOpinions();
    const [commentText, setCommentText] = useState('');
    const navigate = useNavigate();

    const opinion = opinionId ? getOpinionById(opinionId) : undefined;

    if (!opinion) {
        return <div className="p-4 text-center text-danger">Opinión no encontrada.</div>;
    }

    const handleCommentSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!commentText.trim() || !opinionId) return;
        addCommentToOpinion(opinionId, commentText);
        setCommentText('');
    };
    
    return (
        <div className="p-4 pb-8 bg-gray-50 min-h-screen">
            <Button onClick={() => navigate(-1)} variant="ghost" size="sm" className="mb-4 text-primary hover:text-primary-dark" leftIcon={<ArrowUturnLeftIcon/>}>Volver</Button>
            <div className="bg-white shadow-xl rounded-lg p-6">
                <div className="flex justify-between items-start mb-3">
                    <h2 className="text-2xl font-bold text-primary-dark">{opinion.title}</h2>
                    <CategoryTag category={opinion.category} />
                </div>
                <p className="text-sm text-gray-500 mb-1">Por: <span className="font-medium text-gray-700">{opinion.authorDisplayName}</span></p>
                <p className="text-sm text-gray-500 mb-4">Publicado: {new Date(opinion.timestamp).toLocaleString()}</p>
                
                <p className="text-gray-700 leading-relaxed mb-6 whitespace-pre-wrap">{opinion.content}</p>

                <div className="flex items-center space-x-4 mb-6">
                    <Button 
                        onClick={() => supportOpinion(opinion.id)} 
                        leftIcon={<HandThumbUpIcon />} 
                        className="bg-accent/20 text-accent-dark hover:bg-accent/30 font-medium"
                        aria-label={`Apoyar opinión "${opinion.title}"`}
                    >
                        Apoyar ({opinion.supports})
                    </Button>
                    <div className="flex items-center text-gray-600">
                        <ChatBubbleOvalLeftEllipsisIcon className="w-5 h-5 mr-1.5" /> {opinion.comments.length} Comentarios
                    </div>
                </div>

                {opinion.officialResponse && (
                    <div className="bg-secondary/10 border-l-4 border-secondary p-4 rounded-md mb-6">
                        <h4 className="font-semibold text-secondary-dark mb-1">Respuesta Oficial ({new Date(opinion.officialResponse.timestamp).toLocaleDateString()}):</h4>
                        <p className="text-sm text-secondary-dark whitespace-pre-wrap">{opinion.officialResponse.content}</p>
                        <p className="text-xs text-secondary mt-2">- {opinion.officialResponse.adminName}</p>
                    </div>
                )}

                <div className="mt-6">
                    <h4 className="text-lg font-semibold text-secondary-dark mb-3">Comentarios</h4>
                    {opinion.comments.length === 0 ? (
                        <p className="text-sm text-gray-500">No hay comentarios aún. ¡Sé el primero!</p>
                    ) : (
                        <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                            {opinion.comments.sort((a,b) => a.timestamp - b.timestamp).map(comment =>
                                <CommentCard key={comment.id} comment={comment} />
                            )}
                        </div>
                    )}
                     <form onSubmit={handleCommentSubmit} className="mt-4 flex gap-2">
                        <Input 
                            value={commentText} 
                            onChange={(e) => setCommentText(e.target.value)}
                            placeholder="Escribe un comentario..."
                            className="flex-grow"
                            aria-label="Nuevo comentario"
                        />
                        <Button type="submit" size="md" rightIcon={<PaperAirplaneIcon className="w-5 h-5"/>} aria-label="Enviar comentario">Enviar</Button>
                    </form>
                </div>
            </div>
        </div>
    );
};

const MyPostsPage: React.FC = () => {
  const { opinions, getUserOpinions } = useOpinions();
  const { currentUserId } = useAuth();
  const navigate = useNavigate();
  
  const myOpinions = currentUserId ? getUserOpinions(currentUserId) : [];

  return (
    <div className="p-4 pb-24">
      <h2 className="text-2xl font-semibold text-secondary-dark mb-6">Mis Publicaciones</h2>
      {myOpinions.length === 0 && <p className="text-gray-500 text-center py-10">Aún no has publicado ninguna opinión.</p>}
      {myOpinions.sort((a,b) => b.timestamp - a.timestamp).map(op => (
        <OpinionCard key={op.id} opinion={op} onSelect={(id) => navigate(`/student/opinion/${id}`)} />
      ))}
    </div>
  );
};

const NotificationsPage: React.FC = () => {
  const { notifications, markNotificationAsRead } = useOpinions();
  const navigate = useNavigate();

  const studentNotifications = notifications.sort((a,b) => b.timestamp - a.timestamp);


  const handleNotificationClick = (notification: AppNotification) => {
    markNotificationAsRead(notification.id);
    if (notification.opinionId) {
        navigate(`/student/opinion/${notification.opinionId}`);
    }
  }

  return (
    <div className="p-4 pb-24">
      <h2 className="text-2xl font-semibold text-secondary-dark mb-6">Notificaciones</h2>
      {studentNotifications.length === 0 && <p className="text-gray-500 text-center py-10">No tienes notificaciones nuevas.</p>}
      <ul className="space-y-3">
        {studentNotifications.map(n => (
          <li 
            key={n.id} 
            onClick={() => handleNotificationClick(n)}
            className={`p-4 rounded-lg shadow ${n.read ? 'bg-gray-100 hover:bg-gray-200' : 'bg-white hover:bg-gray-50 font-medium border-l-4 border-primary'} cursor-pointer transition-all`}
            role="button"
            tabIndex={0}
            onKeyPress={(e) => e.key === 'Enter' && handleNotificationClick(n)}
          >
            <p className={`text-sm ${n.read ? 'text-gray-700' : 'text-primary-dark'}`}>{n.message}</p>
            <p className="text-xs text-gray-400 mt-1">{new Date(n.timestamp).toLocaleString()}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

const ProfilePage: React.FC = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    }
  return (
    <div className="p-4 pb-24 text-center">
      <UserCircleIcon className="w-24 h-24 text-primary mx-auto mb-4"/>
      <h2 className="text-2xl font-semibold text-secondary-dark mb-2">Mi Perfil</h2>
      <p className="text-gray-600 mb-6">Aquí podrás gestionar tu configuración (Próximamente).</p>
      <Button onClick={handleLogout} variant="danger" size="md">Cerrar Sesión</Button>
    </div>
  );
};

// --- Student Layout ---
const StudentLayout: React.FC = () => {
  const [isSubmitOpinionModalOpen, setIsSubmitOpinionModalOpen] = useState(false);
  const location = useLocation();

  const isDetailPage = location.pathname.includes('/student/opinion/');
  // A more robust way to hide nav might be needed if there are more "detail" like pages without the nav
  const showBottomNav = !isDetailPage;


  return (
    <div className="min-h-screen bg-gray-100">
      <div className={showBottomNav ? "pb-16" : ""}> {/* Add padding for bottom nav if shown */}
        <Routes>
          <Route path="feed" element={<StudentFeedPage />} />
          <Route path="opinion/:opinionId" element={<OpinionDetailPage />} />
          <Route path="myposts" element={<MyPostsPage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route index element={<Navigate to="feed" replace />} />
        </Routes>
      </div>
      {showBottomNav && <StudentBottomNav onShowSubmitOpinion={() => setIsSubmitOpinionModalOpen(true)} />}
      <Modal isOpen={isSubmitOpinionModalOpen} onClose={() => setIsSubmitOpinionModalOpen(false)} title="Publicar Nueva Opinión">
        <OpinionForm onSubmitSuccess={() => {
          setIsSubmitOpinionModalOpen(false); 
          // Consider navigating to myposts or feed after submission
        }} />
      </Modal>
    </div>
  );
};


// --- Admin Page ---
const AdminDashboardPage: React.FC = () => {
  const { opinions } = useOpinions();
  const [selectedOpinionForView, setSelectedOpinionForView] = useState<Opinion | null>(null);
  const [selectedOpinionForResponse, setSelectedOpinionForResponse] = useState<Opinion | null>(null);
  const [geminiSummary, setGeminiSummary] = useState<string | null>(null);
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);
  const { addOfficialResponseToOpinion } = useOpinions();

  const stats = useMemo(() => {
    const total = opinions.length;
    const pending = opinions.filter(op => op.status === 'pending').length;
    const responded = opinions.filter(op => op.status === 'responded').length;
    return { total, pending, responded };
  }, [opinions]);

  const handleRespondSubmit = (opinionId: string, responseText: string) => {
    addOfficialResponseToOpinion(opinionId, responseText);
    setSelectedOpinionForResponse(null); // Close modal
  };

  const handleFetchGeminiSummary = async () => {
    if (!isGeminiAvailable()) {
        setGeminiSummary("La funcionalidad de Gemini no está configurada. Verifica la API Key.");
        return;
    }
    setIsLoadingSummary(true);
    setGeminiSummary(null);
    const pendingOpinions = opinions.filter(op => op.status === 'pending');
    const summary = await summarizeOpinionsForAdmin(pendingOpinions);
    setGeminiSummary(summary);
    setIsLoadingSummary(false);
  };
  
  const sortedOpinionsForAdmin = [...opinions].sort((a,b) => {
    if (a.status === 'pending' && b.status !== 'pending') return -1;
    if (a.status !== 'pending' && b.status === 'pending') return 1;
    return b.timestamp - a.timestamp;
  });

  return (
    <div className="min-h-screen bg-gray-100">
      <AdminHeader />
      <main className="p-6 container mx-auto">
        <h2 className="text-3xl font-semibold text-secondary-dark mb-8">Panel de Control</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <AdminStatCard title="Opiniones Totales" value={stats.total} icon={<DocumentTextIcon/>} colorClass="bg-primary" />
          <AdminStatCard title="Pendientes de Respuesta" value={stats.pending} icon={<BellIcon/>} colorClass="bg-accent" iconColorClass="text-accent-dark" />
          <AdminStatCard title="Respondidas" value={stats.responded} icon={<ChatBubbleOvalLeftEllipsisIcon/>} colorClass="bg-secondary" />
        </div>

        <div className="mb-8 p-6 bg-white rounded-xl shadow-lg">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-secondary-dark">Resumen con IA (Gemini)</h3>
                <Button 
                  onClick={handleFetchGeminiSummary} 
                  disabled={isLoadingSummary || !isGeminiAvailable()} 
                  leftIcon={<LightBulbIcon className="w-5 h-5"/>}
                  variant="secondary"
                >
                    {isLoadingSummary ? 'Analizando...' : 'Analizar Pendientes'}
                </Button>
            </div>
            {!isGeminiAvailable() && <Alert type="info" message="La funcionalidad de resumen con IA requiere una API Key de Gemini configurada." />}
            {isLoadingSummary && <div className="flex justify-center p-4"><LoadingSpinner /></div>}
            {geminiSummary && (
                <div className="mt-4 p-4 bg-secondary/10 border border-secondary/20 rounded-md">
                    <pre className="whitespace-pre-wrap text-sm text-secondary-dark">{geminiSummary}</pre>
                </div>
            )}
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-6">
             <h3 className="text-xl font-semibold text-secondary-dark">Gestión de Opiniones</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Título</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Categoría</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Autor</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {sortedOpinionsForAdmin.map(op => (
                  <AdminOpinionRow 
                    key={op.id} 
                    opinion={op} 
                    onView={setSelectedOpinionForView}
                    onRespond={setSelectedOpinionForResponse}
                  />
                ))}
              </tbody>
            </table>
            {sortedOpinionsForAdmin.length === 0 && <p className="p-6 text-center text-gray-500">No hay opiniones para mostrar.</p>}
          </div>
        </div>
      </main>

      <Modal isOpen={!!selectedOpinionForView} onClose={() => setSelectedOpinionForView(null)} title="Detalle de Opinión" size="lg">
        {selectedOpinionForView && (
            <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
                <h3 className="text-xl font-semibold text-primary-dark">{selectedOpinionForView.title}</h3>
                <p><span className="font-semibold text-gray-700">Autor:</span> {selectedOpinionForView.authorDisplayName}</p>
                <p className="flex items-center"><span className="font-semibold text-gray-700 mr-2">Categoría:</span> <CategoryTag category={selectedOpinionForView.category}/></p>
                <p><span className="font-semibold text-gray-700">Fecha:</span> {new Date(selectedOpinionForView.timestamp).toLocaleString()}</p>
                <p className="font-semibold text-gray-700 mt-2">Contenido:</p>
                <p className="bg-gray-50 p-3 rounded whitespace-pre-wrap text-gray-800">{selectedOpinionForView.content}</p>
                
                {selectedOpinionForView.comments.length > 0 && (
                    <>
                        <p className="font-semibold text-gray-700 mt-2">Comentarios:</p>
                        <div className="space-y-2 max-h-40 overflow-y-auto border p-2 rounded-md bg-gray-50/50">
                        {selectedOpinionForView.comments.sort((a,b) => a.timestamp - b.timestamp).map(c => <CommentCard key={c.id} comment={c}/>)}
                        </div>
                    </>
                )}

                {selectedOpinionForView.officialResponse && (
                    <>
                        <p className="font-semibold text-gray-700 mt-2">Respuesta Oficial:</p>
                        <div className="bg-secondary/10 p-3 rounded border border-secondary/20">
                            <p className="whitespace-pre-wrap text-secondary-dark">{selectedOpinionForView.officialResponse.content}</p>
                            <p className="text-xs text-secondary mt-1">- {selectedOpinionForView.officialResponse.adminName}, {new Date(selectedOpinionForView.officialResponse.timestamp).toLocaleDateString()}</p>
                        </div>
                    </>
                )}
                 <Button onClick={() => setSelectedOpinionForView(null)} variant="secondary" className="mt-4 w-full">Cerrar</Button>
            </div>
        )}
      </Modal>

       <Modal isOpen={!!selectedOpinionForResponse} onClose={() => setSelectedOpinionForResponse(null)} title="Responder Opinión">
        {selectedOpinionForResponse && (
            <AdminResponseForm opinion={selectedOpinionForResponse} onSubmit={handleRespondSubmit} />
        )}
      </Modal>

    </div>
  );
};


// --- App Component (Routing & Protected Routes) ---
const App: React.FC = () => {
  const { currentUserRole } = useAuth();
  const location = useLocation();

  const [showApiKeyWarning, setShowApiKeyWarning] = useState(false);
   useEffect(() => {
    if (!process.env.API_KEY) {
      setShowApiKeyWarning(true);
    }
  }, []);


  return (
    <>
      {showApiKeyWarning && (
        <div className="fixed top-0 left-0 right-0 bg-yellow-400 text-yellow-800 p-2 text-center text-sm z-[100]">
          <strong>Advertencia:</strong> La variable de entorno API_KEY para Gemini no está configurada. La funcionalidad de IA estará limitada o no funcionará.
        </div>
      )}
      <Routes>
        <Route path="/" element={currentUserRole === UserRole.NONE ? <LoginPage /> : <Navigate to={currentUserRole === UserRole.STUDENT ? "/student/feed" : "/admin/dashboard"} />} />
        
        <Route path="/student/*" element={
          currentUserRole === UserRole.STUDENT ? <StudentLayout /> : <Navigate to="/" state={{ from: location }} replace />
        } />
        
        <Route path="/admin/*" element={
          currentUserRole === UserRole.ADMIN ? <AdminDashboardPage /> : <Navigate to="/" state={{ from: location }} replace />
        } />

        <Route path="*" element={<Navigate to="/" replace />} /> {/* Catch-all for undefined routes */}
      </Routes>
    </>
  );
};

export default App;