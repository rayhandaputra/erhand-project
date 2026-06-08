import { create } from 'zustand';
import { 
  collection, 
  query, 
  where, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  doc, 
  orderBy,
  Timestamp
} from 'firebase/firestore';
import { User } from 'firebase/auth';
import { db, auth, standardFields, handleFirestoreError, OperationType } from '~/lib/firebase';

export interface Project {
  id: string;
  name: string;
  description: string;
  deadline: Timestamp | null;
  status: 'PLANNING' | 'ACTIVE' | 'TESTING' | 'UAT' | 'COMPLETED';
  ownerId: string;
  createdAt: Timestamp;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: 'BACKLOG' | 'TODO' | 'IN_PROGRESS' | 'REVIEW' | 'DONE';
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  order: number;
  createdAt: Timestamp;
}

interface ProjectState {
  projects: Project[];
  tasks: Record<string, Task[]>; // projectId -> tasks[]
  loading: boolean;
  
  fetchProjects: () => void;
  fetchTasks: (projectId: string) => void;
  createProject: (data: Omit<Project, 'id' | 'ownerId' | 'createdAt'>) => Promise<void>;
  createTask: (projectId: string, data: Omit<Task, 'id' | 'projectId' | 'createdAt'>) => Promise<void>;
  updateTaskStatus: (projectId: string, taskId: string, status: Task['status']) => Promise<void>;
}

export const useProjectStore = create<ProjectState>((set) => ({
  projects: [],
  tasks: {},
  loading: false,

  fetchProjects: () => {
    let unsubscribe: (() => void) | null = null;
    
    // Create an internal listener for auth state if not already present
    // But since this is called in a useEffect, we can just check auth.currentUser
    const setupListener = (user: User | null) => {
      if (!user) {
        set({ projects: [], loading: false });
        return;
      }
      
      set({ loading: true });
      const q = query(
        collection(db, 'projects'), 
        where('ownerId', '==', user.uid),
        orderBy('createdAt', 'desc')
      );

      unsubscribe = onSnapshot(q, (snapshot) => {
        const projects = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project));
        set({ projects, loading: false });
      }, (error) => {
        handleFirestoreError(error, OperationType.LIST, 'projects');
      });
    };

    if (auth.currentUser) {
      setupListener(auth.currentUser);
    } else {
      // If called before auth is ready, we might need to wait or it will be re-called by RouteGuard
      console.log("fetchProjects called without user, waiting for auth...");
    }

    return () => unsubscribe && unsubscribe();
  },

  fetchTasks: (projectId: string) => {
    const q = query(
      collection(db, 'projects', projectId, 'tasks'),
      orderBy('order', 'asc')
    );

    return onSnapshot(q, (snapshot) => {
      const tasksList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Task));
      set(state => ({
        tasks: { ...state.tasks, [projectId]: tasksList }
      }));
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, `projects/${projectId}/tasks`);
    });
  },

  createProject: async (data) => {
    const user = auth.currentUser;
    if (!user) {
      console.error("User not authenticated");
      return;
    }
    const path = 'projects';
    try {
      await addDoc(collection(db, path), {
        ...data,
        ownerId: user.uid,
        ...standardFields(),
      });
      console.log("Project created successfully");
    } catch (error) {
      console.error("Firestore Error in createProject:", error);
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  },

  createTask: async (projectId, data) => {
    const path = `projects/${projectId}/tasks`;
    try {
      await addDoc(collection(db, path), {
        ...data,
        projectId,
        ...standardFields(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  },

  updateTaskStatus: async (projectId, taskId, status) => {
    const path = `projects/${projectId}/tasks/${taskId}`;
    try {
      await updateDoc(doc(db, path), {
        status,
        updatedAt: Timestamp.now()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  }
}));
