
import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Opinion, UserRole, AppNotification, Comment, OfficialResponse, OpinionCategory } from './types';
import { initialOpinions, initialNotifications, USER_ID_KEY } from './constants'; // Assuming constants.tsx for initial data

// --- Auth Context ---
interface AuthContextType {
  currentUserRole: UserRole;
  currentUserId: string | null;
  setCurrentUserRole: (role: UserRole) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUserRole, setCurrentUserRoleState] = useState<UserRole>(() => {
    return (localStorage.getItem('userRole') as UserRole) || UserRole.NONE;
  });
  const [currentUserId, setCurrentUserIdState] = useState<string | null>(() => {
    return localStorage.getItem(USER_ID_KEY) || null;
  });

  const setCurrentUserRole = (role: UserRole) => {
    localStorage.setItem('userRole', role);
    setCurrentUserRoleState(role);
    if (role !== UserRole.NONE && !localStorage.getItem(USER_ID_KEY)) {
        const newUserId = `user-${Date.now()}-${Math.random().toString(36).substring(2,7)}`;
        localStorage.setItem(USER_ID_KEY, newUserId);
        setCurrentUserIdState(newUserId);
    }
     if (role === UserRole.ADMIN) { // Ensure admin has a distinct ID if needed
        const adminId = `admin-${Date.now()}`;
        localStorage.setItem(USER_ID_KEY, adminId); // Overwrite for admin simplicity
        setCurrentUserIdState(adminId);
    }
  };

  const logout = () => {
    localStorage.removeItem('userRole');
    localStorage.removeItem(USER_ID_KEY);
    setCurrentUserRoleState(UserRole.NONE);
    setCurrentUserIdState(null);
  };
  
  useEffect(() => {
    const role = localStorage.getItem('userRole') as UserRole;
    const userId = localStorage.getItem(USER_ID_KEY);
    if (role) setCurrentUserRoleState(role);
    if (userId) setCurrentUserIdState(userId);
  }, []);


  return (
    <AuthContext.Provider value={{ currentUserRole, currentUserId, setCurrentUserRole, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};


// --- Opinions Context ---
interface OpinionsContextType {
  opinions: Opinion[];
  notifications: AppNotification[];
  addOpinion: (opinionData: Omit<Opinion, 'id' | 'timestamp' | 'supports' | 'comments' | 'officialResponse' | 'status' | 'authorDisplayName'> & {authorInputName?: string} ) => void;
  supportOpinion: (opinionId: string) => void;
  addCommentToOpinion: (opinionId: string, commentText: string) => void;
  addOfficialResponseToOpinion: (opinionId: string, responseText: string) => void;
  getOpinionById: (opinionId: string) => Opinion | undefined;
  markNotificationAsRead: (notificationId: string) => void;
  getUnreadNotificationCount: () => number;
  getUserOpinions: (userId: string) => Opinion[];
}

const OpinionsContext = createContext<OpinionsContextType | undefined>(undefined);

export const OpinionsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { currentUserId, currentUserRole } = useAuth(); // Get currentUserId for authoring

  const [opinions, setOpinions] = useState<Opinion[]>(() => {
    const savedOpinions = localStorage.getItem('opinions');
    return savedOpinions ? JSON.parse(savedOpinions) : initialOpinions;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const savedNotifications = localStorage.getItem('notifications');
    return savedNotifications ? JSON.parse(savedNotifications) : initialNotifications;
  });

  useEffect(() => {
    localStorage.setItem('opinions', JSON.stringify(opinions));
  }, [opinions]);

  useEffect(() => {
    localStorage.setItem('notifications', JSON.stringify(notifications));
  }, [notifications]);

  const addOpinion = useCallback((opinionData: Omit<Opinion, 'id' | 'timestamp' | 'supports' | 'comments' | 'officialResponse' | 'status' | 'authorDisplayName'> & {authorInputName?: string}) => {
    if (!currentUserId) {
        console.error("No current user ID to add opinion");
        return;
    }
    const newOpinion: Opinion = {
      ...opinionData,
      id: `op-${Date.now()}`,
      timestamp: Date.now(),
      supports: 0,
      comments: [],
      officialResponse: null,
      status: 'pending',
      authorId: currentUserId,
      authorDisplayName: opinionData.isAnonymous ? 'Anónimo' : (opinionData.authorInputName || 'Estudiante'),
    };
    setOpinions(prev => [newOpinion, ...prev]);
    // Add a notification for admin (simplified)
    if (currentUserRole === UserRole.STUDENT) {
        const adminNotification: AppNotification = {
            id: `notif-${Date.now()}`,
            message: `Nueva opinión "${newOpinion.title.substring(0,30)}..." ha sido publicada.`,
            timestamp: Date.now(),
            read: false,
            opinionId: newOpinion.id,
        };
        // This notification should ideally only be for admins, complex to implement perfectly here
        // For now, it adds to a general list, admin view would filter or all users see it.
        // Let's assume for now notifications are general or handled by role-specific views.
    }

  }, [currentUserId, currentUserRole]);

  const supportOpinion = useCallback((opinionId: string) => {
    setOpinions(prev => prev.map(op => op.id === opinionId ? { ...op, supports: op.supports + 1 } : op));
  }, []);

  const addCommentToOpinion = useCallback((opinionId: string, commentText: string) => {
    if (!currentUserId) return;

    const newComment: Comment = {
      id: `comment-${Date.now()}`,
      // For demo, assume a student name or generic "Estudiante"
      authorName: currentUserRole === UserRole.STUDENT ? (localStorage.getItem('userName') || 'Estudiante') : 'Admin Staff',
      content: commentText,
      timestamp: Date.now(),
      isReplyByStudent: currentUserRole === UserRole.STUDENT,
    };
    setOpinions(prev => prev.map(op => 
      op.id === opinionId ? { ...op, comments: [...op.comments, newComment] } : op
    ));
  }, [currentUserId, currentUserRole]);

  const addOfficialResponseToOpinion = useCallback((opinionId: string, responseText: string) => {
    const opinionToRespond = opinions.find(op => op.id === opinionId);
    if (!opinionToRespond) return;

    const newResponse: OfficialResponse = {
      content: responseText,
      adminName: 'Equipo Directivo', // Or dynamically set admin name
      timestamp: Date.now(),
    };
    setOpinions(prev => prev.map(op => 
      op.id === opinionId ? { ...op, officialResponse: newResponse, status: 'responded' } : op
    ));

    // Notify the author (if identifiable and not anonymous, or a general notification)
    const newNotification: AppNotification = {
        id: `notif-${Date.now()}`,
        message: `Tu opinión "${opinionToRespond.title.substring(0,30)}..." ha recibido una respuesta oficial.`,
        timestamp: Date.now(),
        read: false,
        opinionId: opinionId,
    };
    setNotifications(prev => [newNotification, ...prev]);

  }, [opinions]);
  
  const getOpinionById = useCallback((opinionId: string) => {
    return opinions.find(op => op.id === opinionId);
  }, [opinions]);

  const markNotificationAsRead = useCallback((notificationId: string) => {
    setNotifications(prev => prev.map(n => n.id === notificationId ? { ...n, read: true } : n));
  }, []);

  const getUnreadNotificationCount = useCallback(() => {
    // This should be role-specific ideally. For now, counts all unread.
    return notifications.filter(n => !n.read).length;
  }, [notifications]);

  const getUserOpinions = useCallback((userId: string) => {
    return opinions.filter(op => op.authorId === userId);
  }, [opinions]);


  return (
    <OpinionsContext.Provider value={{ opinions, notifications, addOpinion, supportOpinion, addCommentToOpinion, addOfficialResponseToOpinion, getOpinionById, markNotificationAsRead, getUnreadNotificationCount, getUserOpinions }}>
      {children}
    </OpinionsContext.Provider>
  );
};

export const useOpinions = (): OpinionsContextType => {
  const context = useContext(OpinionsContext);
  if (context === undefined) {
    throw new Error('useOpinions must be used within an OpinionsProvider');
  }
  return context;
};
