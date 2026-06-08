import { useState, useEffect } from "react";
import { AdminLayout } from "~/components/shared/layouts/AdminLayout";
import { Card } from "~/components/shared/components/Card";
import { 
  Briefcase, Plus, 
  CheckCircle2, Clock, PlayCircle, 
  ChevronRight, BrainCircuit, LayoutGrid, 
  ArrowLeft, Sparkles, MoreVertical, 
  GripVertical, Info
} from "lucide-react";
import { useProjectStore, Project, Task } from "~/store/useProjectStore";
import { brainstormProjectFeatures } from "~/services/geminiService";
import { format } from "date-fns";

export default function AdminProjects() {
  const { projects, tasks, fetchProjects, fetchTasks, createProject, createTask, updateTaskStatus } = useProjectStore();
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isAddingProject, setIsAddingProject] = useState(false);
  const [newProject, setNewProject] = useState({ name: "", description: "" });
  const [brainstormLoading, setBrainstormLoading] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<{ title: string; description: string }[]>([]);

  useEffect(() => {
    const unsub = fetchProjects();
    return () => {
      if (typeof unsub === 'function') unsub();
    };
  }, [fetchProjects]);

  const selectedProject = projects.find(p => p.id === selectedProjectId);

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.name) return;
    await createProject({
      name: newProject.name,
      description: newProject.description,
      status: 'PLANNING',
      deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    });
    setIsAddingProject(false);
    setNewProject({ name: "", description: "" });
  };

  const handleBrainstorm = async () => {
    if (!selectedProject) return;
    setBrainstormLoading(true);
    try {
      const result = await brainstormProjectFeatures(selectedProject.name, selectedProject.description);
      setAiSuggestions(result.features || []);
    } catch (e) {
      console.error(e);
      alert("Gagal melakukan brainstorming AI. Pastikan API Key sudah terkonfigurasi.");
    } finally {
      setBrainstormLoading(false);
    }
  };

  const handleAddSuggestedTask = async (title: string, desc: string) => {
    if (!selectedProjectId) return;
    await createTask(selectedProjectId, {
      title,
      description: desc,
      status: 'BACKLOG',
      priority: 'MEDIUM',
      order: (tasks[selectedProjectId]?.length || 0) + 1,
    });
    setAiSuggestions(prev => prev.filter(s => s.title !== title));
  };

  const handleSelectProject = (id: string) => {
    setSelectedProjectId(id);
    fetchTasks(id);
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
          {!selectedProjectId ? (
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold text-foreground font-display italic">Project Workspace</h1>
                  <p className="text-muted-foreground font-medium">Sistem kendali strategis untuk semua inisiatif digital Anda.</p>
                </div>
                <button 
                  onClick={() => setIsAddingProject(true)}
                  className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all"
                >
                  <Plus className="w-5 h-5" />
                  Inisiasi Proyek
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard title="Total" value={projects.length.toString()} icon={Briefcase} color="text-primary" />
                <StatCard title="Aktif" value={projects.filter(p => p.status === 'ACTIVE').length.toString()} icon={PlayCircle} color="text-blue-500" />
                <StatCard title="Pengerjaan" value={projects.filter(p => ['PLANNING', 'ACTIVE'].includes(p.status)).length.toString()} icon={Clock} color="text-orange-500" />
                <StatCard title="Selesai" value={projects.filter(p => p.status === 'COMPLETED').length.toString()} icon={CheckCircle2} color="text-green-500" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                  <ProjectCard 
                    key={project.id} 
                    project={project} 
                    onSelect={() => handleSelectProject(project.id)} 
                  />
                ))}
                {projects.length === 0 && (
                  <div className="col-span-full py-20 flex flex-col items-center justify-center text-center space-y-4 bg-muted/20 rounded-[32px] border-2 border-dashed border-border/50">
                    <div className="w-20 h-20 bg-muted/50 rounded-full flex items-center justify-center">
                      <LayoutGrid className="w-8 h-8 text-muted-foreground/30" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">Belum ada workspace</h3>
                      <p className="text-muted-foreground max-w-xs mx-auto">Mulai inisiasi proyek pertama Anda untuk mengaktifkan sistem pelacakan Scrum.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <button 
                onClick={() => setSelectedProjectId(null)}
                className="flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Dashboard
              </button>

              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-border">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <h1 className="text-4xl font-bold font-display italic tracking-tight">{selectedProject?.name}</h1>
                    <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-black uppercase rounded-full tracking-widest">{selectedProject?.status}</span>
                  </div>
                  <p className="text-muted-foreground font-medium max-w-2xl">{selectedProject?.description}</p>
                </div>
                <div className="flex items-center gap-3">
                  <button className="p-3 bg-muted rounded-xl hover:bg-accent transition-colors"><MoreVertical className="w-5 h-5" /></button>
                  <button className="px-6 py-3 bg-foreground text-background rounded-xl font-bold">Pengaturan Ruang Kerja</button>
                </div>
              </div>

              {/* Timeline Horizontal */}
              <ProjectTimeline status={selectedProject?.status} />

              <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
                {/* Scrum Board */}
                <div className="xl:col-span-8">
                  <ScrumBoard 
                    projectId={selectedProjectId} 
                    tasks={tasks[selectedProjectId] || []} 
                    onStatusChange={(taskId, status) => updateTaskStatus(selectedProjectId, taskId, status)}
                  />
                </div>

                {/* AI Brainstorming Sidebar */}
                <div className="xl:col-span-4 space-y-6">
                  <Card className="p-6 overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl" />
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-3 bg-primary/10 rounded-xl text-primary">
                        <BrainCircuit className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold">AI Brainstorming</h4>
                        <p className="text-[11px] text-muted-foreground font-bold uppercase tracking-wider">Powered by Gemini 1.5</p>
                      </div>
                    </div>
                    
                    <button 
                      onClick={handleBrainstorm}
                      disabled={brainstormLoading}
                      className="w-full py-4 bg-muted hover:bg-muted-foreground/10 rounded-2xl flex items-center justify-center gap-3 font-bold transition-all disabled:opacity-50"
                    >
                      {brainstormLoading ? <Clock className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5 text-primary" />}
                      Mulai Brainstorming Otonom
                    </button>

                      {aiSuggestions.length > 0 && (
                        <div 
                          className="mt-6 space-y-3 pt-6 border-t border-border"
                        >
                          <p className="text-[10px] font-black uppercase tracking-widest text-primary">Saran Fitur AI:</p>
                          {aiSuggestions.map((s, i) => (
                            <div key={i} className="p-3 bg-primary/5 rounded-xl border border-primary/10 group">
                              <h5 className="text-xs font-bold mb-1">{s.title}</h5>
                              <p className="text-[10px] text-muted-foreground leading-tight mb-2">{s.description}</p>
                              <button 
                                onClick={() => handleAddSuggestedTask(s.title, s.description)}
                                className="w-full py-1.5 bg-primary text-primary-foreground text-[10px] font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                Tambah ke Backlog
                              </button>
                            </div>
                          ))}
                        </div>
                      )}

                    <div className="mt-8 space-y-4">
                      <h5 className="text-xs font-black uppercase tracking-widest text-muted-foreground/50">Backlog Strategis</h5>
                      <div className="space-y-3">
                        <BacklogItem title="Optimasi Arsitektur Database" status="REVIEW" />
                        <BacklogItem title="Integrasi Keamanan Biometrik" status="BACKLOG" />
                        <BacklogItem title="Riset Infrastruktur Edge" status="TODO" />
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 bg-foreground text-background">
                    <h4 className="font-bold flex items-center gap-2 mb-4">
                      <Clock className="w-4 h-4" /> Timeline Deadline
                    </h4>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm opacity-70">Testing Fase 1</span>
                        <span className="text-sm font-bold">12 Mei</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm opacity-70">UAT Internal</span>
                        <span className="text-sm font-bold">28 Mei</span>
                      </div>
                      <div className="flex justify-between items-center text-primary">
                        <span className="text-sm font-bold">Final Deployment</span>
                        <span className="text-sm font-bold">15 Jun</span>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          )}

        {/* Create Project Modal */}
          {isAddingProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <div 
                onClick={() => setIsAddingProject(false)}
                className="absolute inset-0 bg-background/80 backdrop-blur-sm"
              />
              <div
                className="relative w-full max-w-lg bg-card border border-border rounded-[32px] shadow-2xl p-8"
              >
                <h2 className="text-2xl font-bold mb-6 font-display italic">Inisiasi Proyek Baru</h2>
                <form onSubmit={handleCreateProject} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Nama Proyek</label>
                    <input 
                      autoFocus
                      required
                      value={newProject.name}
                      onChange={e => setNewProject({...newProject, name: e.target.value})}
                      className="w-full h-14 px-6 bg-muted/50 rounded-2xl focus:bg-background border border-transparent focus:border-border transition-all outline-none"
                      placeholder="e.g. Sistem ERP Rayhanda"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Deskripsi Strategis</label>
                    <textarea 
                      required
                      value={newProject.description}
                      onChange={e => setNewProject({...newProject, description: e.target.value})}
                      className="w-full min-h-[120px] p-6 bg-muted/50 rounded-2xl focus:bg-background border border-transparent focus:border-border transition-all outline-none resize-none"
                      placeholder="Jelaskan visi dan tujuan proyek ini..."
                    />
                  </div>
                  <div className="flex gap-4 pt-4">
                    <button 
                      type="button"
                      onClick={() => setIsAddingProject(false)}
                      className="flex-1 py-4 font-bold text-muted-foreground hover:bg-muted rounded-2xl transition-colors"
                    >
                      Batal
                    </button>
                    <button 
                      type="submit"
                      className="flex-2 py-4 px-8 bg-primary text-primary-foreground font-bold rounded-2xl shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all"
                    >
                      Buat Workspace
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
      </div>
    </AdminLayout>
  );
}

function ProjectCard({ project, onSelect }: { project: Project; onSelect: () => void }) {
  return (
    <Card 
      onClick={onSelect}
      className="p-6 group cursor-pointer hover:border-primary/50 transition-all hover:shadow-xl hover:shadow-primary/5"
    >
      <div className="flex items-start justify-between mb-6">
        <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
          <Briefcase className="w-6 h-6" />
        </div>
        <button className="p-2 text-muted-foreground hover:bg-muted rounded-lg"><ChevronRight className="w-5 h-5" /></button>
      </div>
      <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.name}</h3>
      <p className="text-sm text-muted-foreground mb-6 line-clamp-2 italic">{project.description}</p>
      
      <div className="flex items-center justify-between pt-6 border-t border-border">
        <div className="flex -space-x-2">
          {[1,2,3].map(i => (
            <div key={i} className="w-6 h-6 rounded-full bg-muted border-2 border-background" />
          ))}
        </div>
        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
          <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
          {project.status}
        </div>
      </div>
    </Card>
  );
}

function ProjectTimeline({ status }: { status?: string }) {
  const stages = [
    { label: 'PLANNING', icon: LayoutGrid },
    { label: 'ACTIVE', icon: PlayCircle },
    { label: 'TESTING', icon: CheckCircle2 },
    { label: 'UAT', icon: Info },
    { label: 'COMPLETED', icon: Briefcase }
  ];

  return (
    <div className="grid grid-cols-5 gap-4">
      {stages.map((stage, idx) => {
        const isActive = status === stage.label;
        const isPast = stages.findIndex(s => s.label === status) > idx;

        return (
          <div key={stage.label} className="relative">
            <div className={`h-2 rounded-full mb-4 ${isPast || isActive ? 'bg-primary' : 'bg-muted'}`} />
            <div className={`flex items-center gap-2 ${isActive ? 'text-foreground' : 'text-muted-foreground'}`}>
              <stage.icon className={`w-4 h-4 ${isActive ? 'text-primary' : ''}`} />
              <span className={`text-[10px] font-black uppercase tracking-widest hidden md:inline`}>{stage.label}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ScrumBoard({ projectId, tasks, onStatusChange }: { projectId: string; tasks: Task[]; onStatusChange: (id: string, s: Task['status']) => void }) {
  const columns: Task['status'][] = ['BACKLOG', 'TODO', 'IN_PROGRESS', 'DONE'];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
      {columns.map(col => (
        <div key={col} className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <h4 className="text-xs font-black uppercase tracking-widest text-muted-foreground/60">{col}</h4>
            <span className="text-[10px] px-2 py-0.5 bg-muted rounded-full font-bold">{tasks.filter(t => t.status === col).length}</span>
          </div>
          
          <div className="min-h-[500px] p-2 bg-muted/30 rounded-[32px] space-y-4 border border-transparent hover:border-border transition-colors">
            {tasks.filter(t => t.status === col).map((task, index) => (
              <div
                key={task.id}
                className="p-5 bg-card border border-border rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[8px] font-black tracking-widest uppercase px-2 py-0.5 rounded-md ${
                    task.priority === 'HIGH' ? 'bg-red-500/10 text-red-500' : 
                    task.priority === 'MEDIUM' ? 'bg-orange-500/10 text-orange-500' : 
                    'bg-green-500/10 text-green-500'
                  }`}>
                    {task.priority}
                  </span>
                  <GripVertical className="w-4 h-4 text-muted-foreground/30" />
                </div>
                <h5 className="font-bold text-sm mb-2">{task.title}</h5>
                <p className="text-[10px] text-muted-foreground line-clamp-2 leading-relaxed font-medium">{task.description}</p>
                
                <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                  <div className="w-5 h-5 rounded-full bg-muted" />
                  <span className="text-[9px] text-muted-foreground font-bold">2d ago</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function BacklogItem({ title, status }: { title: string; status: string }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2 hover:translate-x-1 transition-transform cursor-pointer group">
      <div className="flex items-center gap-3">
        <div className={`w-1.5 h-1.5 rounded-full ${status === 'REVIEW' ? 'bg-orange-500' : status === 'TODO' ? 'bg-blue-500' : 'bg-muted'}`} />
        <span className="text-xs font-bold text-foreground group-hover:text-primary transition-colors">{title}</span>
      </div>
      <ChevronRight className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color }: { title: string; value: string; icon: any; color: string }) {
  return (
    <Card className="p-6 relative overflow-hidden group">
      <div className="relative z-10">
        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2 font-display">{title}</p>
        <div className="flex items-baseline gap-2">
          <h2 className="text-4xl font-bold font-display italic tracking-tighter">{value}</h2>
        </div>
      </div>
      <Icon className={`absolute -right-4 -bottom-4 w-24 h-24 ${color} opacity-[0.03] group-hover:opacity-[0.08] transition-opacity`} />
    </Card>
  );
}
