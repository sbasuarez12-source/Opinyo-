
import React, { useState, ReactNode } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Opinion, OpinionCategory, Comment as CommentType, OfficialResponse, UserRole } from './types';
import { 
    APP_NAME,
    CATEGORIES_CONFIG, HandThumbUpIcon, ChatBubbleOvalLeftEllipsisIcon, AcademicCapIcon, 
    BuildingOfficeIcon, UserGroupIcon, CalendarDaysIcon, ChatBubbleLeftEllipsisIcon,
    HomeIcon, DocumentTextIcon, PlusCircleIcon, BellIcon, UserCircleIcon, XMarkIcon, PaperAirplaneIcon, EyeIcon, PencilSquareIcon, ArrowUturnLeftIcon, LightBulbIcon
} from './constants';
import { useAuth, useOpinions } from './contexts';

// --- Basic UI Components ---

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', size = 'md', className = '', leftIcon, rightIcon, ...props }) => {
  const baseStyle = "font-semibold rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150 hover:shadow-md active:scale-95";
  
  const variantStyles = {
    primary: "bg-primary text-white hover:bg-primary-dark focus:ring-primary",
    secondary: "bg-secondary text-white hover:bg-secondary-dark focus:ring-secondary",
    danger: "bg-danger text-white hover:bg-red-600 focus:ring-danger",
    ghost: "bg-transparent text-primary hover:bg-primary/10 focus:ring-primary",
    accent: "bg-accent text-accent-dark hover:bg-accent-dark hover:text-white focus:ring-accent", // Assuming accent is light, text might need to be dark
  };

  const sizeStyles = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  return (
    <button className={`${baseStyle} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`} {...props}>
      {leftIcon && <span className="mr-2">{leftIcon}</span>}
      {children}
      {rightIcon && <span className="ml-2">{rightIcon}</span>}
    </button>
  );
};

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, size = 'md' }) => {
  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div className={`bg-white rounded-lg shadow-xl p-6 w-full ${sizeClasses[size]} transform transition-all`}>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-secondary-dark">{title}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
};

export const LoadingSpinner: React.FC<{ size?: string }> = ({ size = 'w-8 h-8' }) => (
  <div className={`animate-spin rounded-full border-4 border-primary border-t-transparent ${size}`} />
);

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}
export const Input: React.FC<InputProps> = ({ label, id, error, className, ...props }) => (
  <div className="w-full">
    {label && <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
    <input
      id={id}
      className={`block w-full px-3 py-2 border ${error ? 'border-danger' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm ${className}`}
      {...props}
    />
    {error && <p className="mt-1 text-sm text-danger">{error}</p>}
  </div>
);

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}
export const TextArea: React.FC<TextAreaProps> = ({ label, id, error, className, ...props }) => (
  <div className="w-full">
    {label && <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
    <textarea
      id={id}
      rows={4}
      className={`block w-full px-3 py-2 border ${error ? 'border-danger' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm ${className}`}
      {...props}
    />
    {error && <p className="mt-1 text-sm text-danger">{error}</p>}
  </div>
);

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: Array<{ value: string; label: string }>;
}
export const Select: React.FC<SelectProps> = ({ label, id, error, options, className, ...props }) => (
  <div className="w-full">
    {label && <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
    <select
      id={id}
      className={`block w-full pl-3 pr-10 py-2 border ${error ? 'border-danger' : 'border-gray-300'} bg-white rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm ${className}`}
      {...props}
    >
      {options.map(option => (
        <option key={option.value} value={option.value}>{option.label}</option>
      ))}
    </select>
    {error && <p className="mt-1 text-sm text-danger">{error}</p>}
  </div>
);

export const Alert: React.FC<{type: 'success' | 'error' | 'info', message: string, onClose?: () => void}> = ({ type, message, onClose}) => {
    const baseClasses = "p-4 rounded-md flex items-center justify-between";
    const typeClasses = {
        success: "bg-accent-light text-accent-dark", // Lime based
        error: "bg-red-100 text-red-700", // Standard red for error
        info: "bg-secondary-light/20 text-secondary-dark", // Petrol blue based
    };

    return (
        <div className={`${baseClasses} ${typeClasses[type]}`}>
            <p>{message}</p>
            {onClose && (
                <button onClick={onClose} className="ml-4 text-current">
                    <XMarkIcon className="w-5 h-5"/>
                </button>
            )}
        </div>
    );
}

// --- Opinion Components ---

export const CategoryTag: React.FC<{ category: OpinionCategory }> = ({ category }) => {
  const categoryConfig = CATEGORIES_CONFIG.find(c => c.value === category);
  const colors = {
    [OpinionCategory.ACADEMIC]: 'bg-primary/10 text-primary-dark', // Orange
    [OpinionCategory.INFRASTRUCTURE]: 'bg-secondary/10 text-secondary-dark', // Petrol Blue
    [OpinionCategory.COEXISTENCE]: 'bg-accent/20 text-accent-dark', // Lime
    [OpinionCategory.EVENTS]: 'bg-purple-100 text-purple-700', // Keep purple for variety or change to another theme variant
    [OpinionCategory.OTHER]: 'bg-gray-100 text-gray-700',
  };
  return (
    <span className={`px-2 py-1 text-xs font-medium rounded-full ${colors[category]} flex items-center whitespace-nowrap`}>
      {categoryConfig?.icon && <span className="mr-1.5">{React.cloneElement(categoryConfig.icon as React.ReactElement<{ className?: string }>, { className: "w-3.5 h-3.5" })}</span>}
      {categoryConfig?.label || category}
    </span>
  );
};

interface OpinionCardProps {
  opinion: Opinion;
  onSelect: (opinionId: string) => void;
}

export const OpinionCard: React.FC<OpinionCardProps> = ({ opinion, onSelect }) => {
  const { supportOpinion } = useOpinions();
  const truncatedContent = opinion.content.length > 100 ? opinion.content.substring(0, 100) + '...' : opinion.content;

  return (
    <div className="bg-white shadow-lg rounded-xl p-5 mb-6 transition-all hover:shadow-xl cursor-pointer" onClick={() => onSelect(opinion.id)}>
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-semibold text-primary-dark">{opinion.title}</h3>
        <CategoryTag category={opinion.category} />
      </div>
      <p className="text-sm text-gray-500 mb-1">
        Publicado por: <span className="font-medium text-gray-700">{opinion.authorDisplayName}</span>
      </p>
      <p className="text-sm text-gray-500 mb-3">
        {new Date(opinion.timestamp).toLocaleDateString()}
      </p>
      <p className="text-gray-700 mb-4 text-sm leading-relaxed">{truncatedContent}</p>
      {opinion.officialResponse && (
        <div className="bg-secondary/10 border border-secondary/20 p-3 rounded-md mb-3">
          <p className="text-xs font-semibold text-secondary-dark">Respuesta Oficial:</p>
          <p className="text-xs text-secondary-dark mt-1">{opinion.officialResponse.content.substring(0,80)}...</p>
        </div>
      )}
      <div className="flex justify-between items-center text-sm text-gray-600">
        <button 
          onClick={(e) => { e.stopPropagation(); supportOpinion(opinion.id); }}
          className="flex items-center text-accent-dark hover:text-accent-dark font-medium transition-colors py-1 px-2 rounded-md hover:bg-accent/20"
          aria-label={`Apoyar opinión "${opinion.title}"`}
        >
          <HandThumbUpIcon className="w-4 h-4 mr-1.5" /> Apoyar ({opinion.supports})
        </button>
        <div className="flex items-center">
          <ChatBubbleOvalLeftEllipsisIcon className="w-4 h-4 mr-1.5" /> {opinion.comments.length} Comentarios
        </div>
      </div>
    </div>
  );
};

interface OpinionFormProps {
  onSubmitSuccess: () => void;
}

export const OpinionForm: React.FC<OpinionFormProps> = ({ onSubmitSuccess }) => {
  const { addOpinion } = useOpinions();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<OpinionCategory>(OpinionCategory.ACADEMIC);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [authorInputName, setAuthorInputName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError('El título y el contenido son obligatorios.');
      return;
    }
    if (!isAnonymous && !authorInputName.trim()) {
      setError('Por favor, ingresa tu nombre o marca la casilla de anónimo.');
      return;
    }
    setError('');
    addOpinion({ title, content, category, isAnonymous, authorInputName });
    onSubmitSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      <Input label="Título de la Opinión" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ej: Mejorar la biblioteca" required />
      <TextArea label="Describe tu idea o preocupación" value={content} onChange={(e) => setContent(e.target.value)} placeholder="Detalla tu propuesta aquí..." required />
      <Select
        label="Categoría"
        value={category}
        onChange={(e) => setCategory(e.target.value as OpinionCategory)}
        options={CATEGORIES_CONFIG.map(c => ({ value: c.value, label: c.label }))}
      />
      <div className="flex items-center">
        <input id="anonymous" type="checkbox" checked={isAnonymous} onChange={(e) => setIsAnonymous(e.target.checked)} className="h-4 w-4 text-primary border-gray-300 rounded focus:ring-primary" />
        <label htmlFor="anonymous" className="ml-2 block text-sm text-gray-900">Publicar de forma anónima</label>
      </div>
      {!isAnonymous && (
         <Input label="Tu Nombre (Visible)" value={authorInputName} onChange={(e) => setAuthorInputName(e.target.value)} placeholder="Ej: Juan Pérez" required={!isAnonymous} />
      )}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Adjuntar archivo (opcional)</label>
        <input type="file" className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/20 file:text-primary-dark hover:file:bg-primary/30"/>
        <p className="text-xs text-gray-500 mt-1">Tamaño máximo 5MB. Tipos permitidos: JPG, PNG, PDF.</p>
      </div>
      <Button type="submit" className="w-full" leftIcon={<PaperAirplaneIcon className="w-5 h-5"/>}>Enviar Opinión</Button>
    </form>
  );
};


// --- Layout Components ---

export const StudentBottomNav: React.FC<{ onShowSubmitOpinion: () => void }> = ({ onShowSubmitOpinion }) => {
  const navigate = useNavigate();
  const { getUnreadNotificationCount } = useOpinions();
  const unreadCount = getUnreadNotificationCount();
  const location = useLocation();


  const navItems = [
    { path: "/student/feed", label: "Feed", icon: <HomeIcon /> },
    { path: "/student/myposts", label: "Mis Posts", icon: <DocumentTextIcon /> },
    { path: null, label: "Publicar", icon: <PlusCircleIcon />, action: onShowSubmitOpinion, isCentral: true },
    { path: "/student/notifications", label: "Alertas", icon: <BellIcon />, badge: unreadCount > 0 ? unreadCount : undefined },
    { path: "/student/profile", label: "Perfil", icon: <UserCircleIcon /> },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white shadow-top-lg border-t border-gray-200 z-40">
      <div className="max-w-md mx-auto flex justify-around items-center h-16">
        {navItems.map((item) => {
          const isActive = item.path && location.pathname.startsWith(item.path);
          return (
            <button
              key={item.label}
              onClick={() => item.path ? navigate(item.path) : (item.action && item.action())}
              className={`flex flex-col items-center justify-center hover:text-primary transition-colors p-2 relative group ${item.isCentral ? '-mt-6 p-3 bg-white rounded-full shadow-md border-2 border-primary hover:bg-primary/5' : 'flex-1'}`}
              aria-label={item.label}
            >
              {React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, { 
                className: `${item.isCentral ? 'w-8 h-8 text-primary group-hover:text-primary-dark' : `w-6 h-6 ${isActive ? 'text-primary' : 'text-gray-500 group-hover:text-primary'}`}`
              })}
              {!item.isCentral && <span className={`text-xs mt-1 ${isActive ? 'text-primary font-medium' : 'text-gray-500 group-hover:text-primary'}`}>{item.label}</span>}
              {item.badge && (
                <span className="absolute top-1 right-1 transform translate-x-1/2 -translate-y-1/2 bg-danger text-white text-xs font-semibold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export const AdminHeader: React.FC = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    }
    return (
        <header className="bg-secondary-dark text-white p-4 shadow-md sticky top-0 z-50">
            <div className="container mx-auto flex justify-between items-center">
                <h1 className="text-xl font-semibold">{APP_NAME} - Panel de Administración</h1>
                <Button onClick={handleLogout} variant="danger" size="sm">Cerrar Sesión</Button>
            </div>
        </header>
    );
}

// --- Admin Components ---
interface AdminStatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  colorClass: string; // e.g. bg-primary, text-white
  iconColorClass?: string;
}
export const AdminStatCard: React.FC<AdminStatCardProps> = ({ title, value, icon, colorClass, iconColorClass = "text-white" }) => (
  <div className={`bg-white p-6 rounded-xl shadow-lg flex items-center space-x-4`}>
    <div className={`p-3 rounded-full ${colorClass}`}>
      {React.cloneElement(icon as React.ReactElement<{ className?: string }>, { className: `w-6 h-6 ${iconColorClass}` })}
    </div>
    <div>
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-semibold text-secondary-dark">{value}</p>
    </div>
  </div>
);

interface AdminOpinionRowProps {
  opinion: Opinion;
  onView: (opinion: Opinion) => void;
  onRespond: (opinion: Opinion) => void;
}
export const AdminOpinionRow: React.FC<AdminOpinionRowProps> = ({ opinion, onView, onRespond }) => (
  <tr className="border-b border-gray-200 hover:bg-gray-50/50">
    <td className="px-4 py-3 text-sm text-gray-800 font-medium">{opinion.title}</td>
    <td className="px-4 py-3 text-sm"><CategoryTag category={opinion.category} /></td>
    <td className="px-4 py-3 text-sm text-gray-600">{opinion.authorDisplayName}</td>
    <td className="px-4 py-3 text-sm text-gray-600">{new Date(opinion.timestamp).toLocaleDateString()}</td>
    <td className="px-4 py-3 text-sm">
      <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${opinion.status === 'pending' ? 'bg-accent/20 text-accent-dark' : 'bg-secondary/10 text-secondary-dark'}`}>
        {opinion.status === 'pending' ? 'Pendiente' : 'Respondida'}
      </span>
    </td>
    <td className="px-4 py-3 text-sm space-x-2">
      <Button variant="ghost" size="sm" onClick={() => onView(opinion)} leftIcon={<EyeIcon className="w-4 h-4"/>}>Ver</Button>
      {opinion.status === 'pending' && (
        <Button variant="primary" size="sm" onClick={() => onRespond(opinion)} leftIcon={<PencilSquareIcon className="w-4 h-4"/>}>Responder</Button>
      )}
    </td>
  </tr>
);

interface AdminResponseFormProps {
    opinion: Opinion;
    onSubmit: (opinionId: string, responseText: string) => void;
}
export const AdminResponseForm: React.FC<AdminResponseFormProps> = ({ opinion, onSubmit }) => {
    const [responseText, setResponseText] = useState(opinion.officialResponse?.content || '');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!responseText.trim()) {
            setError('La respuesta no puede estar vacía.');
            return;
        }
        setError('');
        onSubmit(opinion.id, responseText);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
             {error && <Alert type="error" message={error} onClose={() => setError('')} />}
            <p className="text-sm text-gray-600">Respondiendo a: <span className="font-semibold text-primary-dark">{opinion.title}</span></p>
            <TextArea
                label="Respuesta Oficial"
                value={responseText}
                onChange={(e) => setResponseText(e.target.value)}
                placeholder="Escribe la respuesta oficial aquí..."
                rows={6}
                required
            />
            <Button type="submit" className="w-full" leftIcon={<PaperAirplaneIcon className="w-5 h-5"/>}>Enviar Respuesta</Button>
        </form>
    );
};

export const CommentCard: React.FC<{ comment: CommentType }> = ({ comment }) => (
  <div className={`p-3 rounded-lg mb-2 ${comment.isReplyByStudent ? 'bg-gray-100' : 'bg-primary/10 ml-4 border-l-4 border-primary'}`}>
    <div className="flex justify-between items-center text-xs text-gray-500 mb-1">
      <span className={`font-semibold ${comment.isReplyByStudent ? 'text-gray-700' : 'text-primary-dark'}`}>{comment.authorName}</span>
      <span>{new Date(comment.timestamp).toLocaleString()}</span>
    </div>
    <p className="text-sm text-gray-700">{comment.content}</p>
  </div>
);
