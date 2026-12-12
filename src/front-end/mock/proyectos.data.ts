import type { ProyectosType } from "../interface/proyectos.interface";


export const misProyectos:ProyectosType[] = 
[
    {
        id:"1",
        nombre:"Type-Zen",
        portada:"/multimedia/type-zen.jpeg",
        descripcion:"Nace de la necesidad de revolucionar la mecanografía tradicional. Desarrolle esta plataforma para que los textos dejen de ser estáticos y evolucionen según el progreso del usuario, mediante IA. Actualmente trabajando integramente en la arquitectura de la versión 3.0 con integración 3D y audio, refactorización y cambio de estructura.",
        enlace:"https://type-zen.vercel.app/",
        tecnologias:["Next.js","PrismaDB", "JavaSript", "React", "Three.js"],
        video: "/multimedia/tv1.mp4",
    },

    {
        id:"2",
        nombre:"Calendario-Gxfre",
        portada:"/multimedia/calendario-gxfre.png",
        descripcion:"Nacido a petición de un amigo, y convirtiéndose en mi primer proyecto freelance, esta plataforma soluciona la gestión de su comunidad y sus streams. Implementé un calendario interactivo con sistema de alertas, autenticación nativa mediante Twitch, un sistema de votaciones y una pasarela de comunicación que actúa como intermediario entre los mensajes de la web y el correo del cliente.",
        enlace:"https://calendario-gxfre.vercel.app/",
        tecnologias:["Next.js","React","Supabase","Tailwind","Framer Motion"],
        video: "/multimedia/c1.mp4",
    },

    {
        id:"3",
        nombre:"KS-Studio",
        portada:"/multimedia/ksStudio.png",
        descripcion:"Plataforma desarrollada para el proyecto de serígrafia de un familiar. A nivel visual, destaca por una experiencia inmersiva con animaciones mediante scroll y una exposición de productos muy limpia. A nivel técnico, implemente un panel de control a medida que permite al cliente gestionar todo su catálogo (CRUD) de forma intuitiva y sin necesidad de acceder a la base de datos.",
        enlace:"https://ks-studios.vercel.app/",
        tecnologias:["Next.js","React","TypeScript","Tailwind","Supabase","Spline Tools"],
        video: "/multimedia/kv1.mp4",
    },

    {
        id:"4",
        nombre:"Pasamos Lista",
        portada:"/multimedia/pasamos-lista.jpeg",
        descripcion:"Es una extensión de navegador que ayuda al profesor a pasar lista en clase. Una webcam fija en el aula y visión artificial que corre en local, sin enviar imágenes a ningún servidor, detectan qué pupitres están ocupados y cuáles vacíos. Después pre-marca las ausencias en la plataforma de asistencia, y el profesor revisa y corrige antes de confirmar",
        enlace:"https://github.com/aaitorvalido/Pasamos-Lista",
        tecnologias:["React","TypeScript","Vite","TensorFlow.js + COCO SSD", "Chrome Extensions Api"]
    }
]