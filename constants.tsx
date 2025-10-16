import React from 'react';
import { OpinionCategory, Opinion, AppNotification } from './types';

export const APP_NAME = "OpinYo";
export const USER_ID_KEY = 'opinyo-user-id';

// --- Icon Components ---
// Using simple SVGs as placeholders, inspired by heroicons.
export const HandThumbUpIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M6.633 10.5c.806 0 1.533-.422 2.031-1.08a9.041 9.041 0 012.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 00.322-1.672V3a.75.75 0 01.75-.75A2.25 2.25 0 0116.5 4.5c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 01-2.649 7.521c-.388.482-.987.729-1.605.729H13.48c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 00-1.423-.23H5.904M6.633 10.5l-1.07-1.07a.454.454 0 00-.639.052l-.08.08a.454.454 0 00.052.639l1.07 1.07m0 0a4.496 4.496 0 00-3.364 1.618 4.5 4.5 0 00-1.802 3.364V18a.75.75 0 00.75.75h4.5a.75.75 0 00.75-.75v-4.5a4.5 4.5 0 00-1.802-3.364A4.496 4.496 0 006.633 10.5z" /></svg>
);
export const ChatBubbleOvalLeftEllipsisIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.917-.464-1.255a11.942 11.942 0 01-2.13-3.086c-1.282-2.434-1.884-5.147-1.884-7.962 0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" /></svg>
);
export const AcademicCapIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0l-3.976 5.197m0 0a59.927 59.927 0 01-2.182.84l-1.027 1.713a60.435 60.435 0 002.182-.84m6.581-4.819A9.915 9.915 0 0012 5.093c1.616 0 3.13.433 4.408 1.186m-8.816 0c.678.322 1.382.587 2.12.793m8.816 0c-.738-.206-1.442-.47-2.12-.793" /></svg>
);
export const BuildingOfficeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h6M9 12h6m-6 5.25h6M5.25 6h.008v.008H5.25V6zm.75 0h.008v.008H6V6zm.75 0h.008v.008H6.75V6zm.75 0h.008v.008H7.5V6zm.75 0h.008v.008H8.25V6zm5.25-3.75h.008v.008H13.5V3zm.75 0h.008v.008H14.25V3zm.75 0h.008v.008H15V3zm.75 0h.008v.008H15.75V3zm.75 0h.008v.008H16.5V3z" /></svg>
);
export const UserGroupIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m-7.5-2.228a4.5 4.5 0 00-1.897-3.886l-2.024-1.19a4.5 4.5 0 00-6.108 3.906l.372 2.884a4.5 4.5 0 004.426 4.022l2.08-.25a4.5 4.5 0 004.426-4.022zM18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m-7.5-2.228a4.5 4.5 0 00-1.897-3.886l-2.024-1.19a4.5 4.5 0 00-6.108 3.906l.372 2.884a4.5 4.5 0 004.426 4.022l2.08-.25a4.5 4.5 0 004.426-4.022zM18 18.72L17.25 19.5m.75-.78A6 6 0 0012 15a6 6 0 00-6 3.75m12 0L17.25 19.5m.75-.78v-3.375c0-.621-.504-1.125-1.125-1.125s-1.125.504-1.125 1.125v3.375" /></svg>
);
export const CalendarDaysIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18M-4.5 12h22.5" /></svg>
);
export const ChatBubbleLeftEllipsisIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a11.97 11.97 0 00.957-3.488c.082-.417.15-.835.212-1.263a3.75 3.75 0 00-3.32-4.424V3.75a3.75 3.75 0 00-3.75-3.75H5.25a3.75 3.75 0 00-3.75 3.75v5.25z" /></svg>
);
export const HomeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h7.5" /></svg>
);
export const DocumentTextIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>
);
export const PlusCircleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
);
export const BellIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" /></svg>
);
export const UserCircleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
);
export const XMarkIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
);
export const PaperAirplaneIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" /></svg>
);
export const EyeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.432 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
);
export const PencilSquareIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" /></svg>
);
export const ArrowUturnLeftIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" /></svg>
);
export const LightBulbIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.311a6.01 6.01 0 00-1.5-1.84m1.5 1.84V21m-1.5-3.16V18m0 0a6.01 6.01 0 01-1.5-1.84m1.5 1.84a6.01 6.01 0 001.5-1.84m-3.75 2.311a12.06 12.06 0 004.5 0" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-3.722 0-6.75 2.686-6.75 6s3.028 6 6.75 6c3.723 0 6.75-2.686 6.75-6S15.723 3 12 3z" /></svg>
);
export const ArrowPathIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0011.664 0l3.18-3.185m-3.181-4.992l-3.182-3.182a8.25 8.25 0 00-11.664 0l-3.18 3.185" /></svg>
);


// --- Configurations ---
export const CATEGORIES_CONFIG = [
  { value: OpinionCategory.ACADEMIC, label: 'Académicas', icon: <AcademicCapIcon /> },
  { value: OpinionCategory.INFRASTRUCTURE, label: 'Infraestructura', icon: <BuildingOfficeIcon /> },
  { value: OpinionCategory.COEXISTENCE, label: 'Convivencia', icon: <UserGroupIcon /> },
  { value: OpinionCategory.EVENTS, label: 'Eventos y Actividades', icon: <CalendarDaysIcon /> },
  { value: OpinionCategory.OTHER, label: 'Otro', icon: <ChatBubbleLeftEllipsisIcon /> },
];


// --- Initial Data ---
export const initialOpinions: Opinion[] = [
  {
    id: 'op-1',
    title: 'Mejorar la calidad del café en la cafetería',
    content: 'El café que se sirve actualmente en la cafetería es de muy baja calidad y a menudo está frío. Sería genial si pudieran ofrecer opciones de mejor calidad, quizás de un proveedor local. Muchos estudiantes estaríamos dispuestos a pagar un poco más por un buen café para empezar el día.',
    category: OpinionCategory.INFRASTRUCTURE,
    authorId: 'student-123',
    authorDisplayName: 'Estudiante Preocupado',
    isAnonymous: false,
    timestamp: Date.now() - 86400000 * 2, // 2 days ago
    supports: 42,
    comments: [
      { id: 'c-1', authorName: 'Ana', content: '¡Totalmente de acuerdo! El café es terrible.', timestamp: Date.now() - 86400000, isReplyByStudent: true },
      { id: 'c-2', authorName: 'Luis', content: 'Sí, por favor. Un buen café hace la diferencia.', timestamp: Date.now() - 72000000, isReplyByStudent: true },
    ],
    officialResponse: {
      content: 'Gracias por tu feedback. Estamos revisando nuestro contrato con el proveedor actual y explorando nuevas opciones para mejorar la calidad del café. Esperamos tener noticias pronto.',
      adminName: 'Equipo Directivo',
      timestamp: Date.now() - 36000000,
    },
    status: 'responded',
  },
  {
    id: 'op-2',
    title: 'Más actividades extracurriculares de deportes',
    content: 'Me gustaría proponer que se ofrezcan más actividades deportivas después de clases. Actualmente las opciones son limitadas y los clubes existentes están llenos. Podríamos tener equipos de voleibol, baloncesto o incluso un club de ajedrez. Ayudaría mucho a la integración y al bienestar de los estudiantes.',
    category: OpinionCategory.EVENTS,
    authorId: 'student-456',
    authorDisplayName: 'Anónimo',
    isAnonymous: true,
    timestamp: Date.now() - 86400000, // 1 day ago
    supports: 78,
    comments: [],
    officialResponse: null,
    status: 'pending',
  },
   {
    id: 'op-3',
    title: 'Horarios de la biblioteca',
    content: 'Los horarios de la biblioteca son muy restringidos, especialmente en época de exámenes. Cierra muy temprano y no abre los fines de semana. Sería de gran ayuda que se extendiera el horario hasta más tarde y que abriera al menos los sábados por la mañana.',
    category: OpinionCategory.ACADEMIC,
    authorId: 'student-789',
    authorDisplayName: 'Sofía R.',
    isAnonymous: false,
    timestamp: Date.now() - 86400000 * 5, // 5 days ago
    supports: 112,
    comments: [
        { id: 'c-3', authorName: 'Marcos', content: 'Apoyo esto. Es imposible estudiar en la biblioteca con los horarios actuales.', timestamp: Date.now() - 86400000 * 4, isReplyByStudent: true },
    ],
    officialResponse: null,
    status: 'pending',
  }
];

export const initialNotifications: AppNotification[] = [
  {
    id: 'notif-1',
    message: 'Tu opinión "Mejorar la calidad del café..." ha recibido una respuesta oficial.',
    timestamp: Date.now() - 36000000,
    read: true,
    opinionId: 'op-1',
  },
   {
    id: 'notif-2',
    message: 'Bienvenido a OpinYo. ¡Explora las opiniones y comparte la tuya!',
    timestamp: Date.now() - 86400000 * 3,
    read: false,
  },
];
