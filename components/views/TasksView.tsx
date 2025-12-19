import React from 'react';
import { ViewState, Task } from '../../types';
import { CheckCircle2, ChevronRight, ExternalLink } from 'lucide-react';
import { HolidayLights, SnowSystem } from '../ui/ParticleSystems';
import { Icon3D } from '../ui/Icon3D';

interface TasksViewProps {
    setView: (v: ViewState) => void;
    tasks: Task[];
    handleTaskComplete: (taskId: string | number) => void;
}

export const TasksView: React.FC<TasksViewProps> = ({ setView, tasks, handleTaskComplete }) => {
    return (
        <div className="px-6 pt-12 pb-32 animate-fadeIn relative z-10 h-full overflow-y-auto custom-scrollbar">
            <HolidayLights />
            <SnowSystem />

            {/* Header */}
            <div className="flex flex-col items-center mb-8 relative z-20">
                <div className="w-16 h-16 bg-green-500/10 rounded-2xl rotate-3 flex items-center justify-center border border-green-500/20 mb-4 shadow-[0_0_30px_rgba(34,197,94,0.15)]">
                    <Icon3D src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Clipboard.png" size={48} />
                </div>
                <h2 className="text-3xl font-mono font-bold text-white tracking-widest text-center">MISSIONS</h2>
                <p className="text-sm text-mono-dim text-center mt-2">
                    Complete tasks to earn huge Frost rewards.
                </p>
            </div>

            {/* Task Categories */}
            <div className="space-y-6">
                {/* Daily Tasks */}
                <div>
                    <h3 className="text-[10px] font-bold text-mono-dim uppercase tracking-widest mb-3 pl-2">Daily Operations</h3>
                    <div className="space-y-2">
                        {tasks.filter(t => t.type === 'DAILY').map(task => (
                            <TaskItem key={task.id} task={task} onComplete={() => handleTaskComplete(task.id)} />
                        ))}
                    </div>
                </div>

                {/* Social Tasks */}
                <div>
                    <h3 className="text-[10px] font-bold text-mono-dim uppercase tracking-widest mb-3 pl-2">Social Engineering</h3>
                    <div className="space-y-2">
                        {tasks.filter(t => t.type === 'SOCIAL').map(task => (
                            <TaskItem key={task.id} task={task} onComplete={() => handleTaskComplete(task.id)} />
                        ))}
                    </div>
                </div>

                {/* Partner Tasks */}
                <div>
                    <h3 className="text-[10px] font-bold text-mono-dim uppercase tracking-widest mb-3 pl-2">Partnerships</h3>
                    <div className="space-y-2">
                        {tasks.filter(t => t.type === 'PARTNER').map(task => (
                            <TaskItem key={task.id} task={task} onComplete={() => handleTaskComplete(task.id)} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const TaskItem: React.FC<{ task: Task; onComplete: () => void }> = ({ task, onComplete }) => {
    return (
        <div
            className={`void-glass p-3 rounded-xl flex items-center justify-between border border-white/5 transition-all group active:scale-[0.98] cursor-pointer ${task.isCompleted ? 'opacity-50 grayscale' : 'hover:border-white/20'}`}
            onClick={() => !task.isCompleted && onComplete()}
        >
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center p-1">
                    <img src={task.icon} className="w-full h-full object-contain" alt="" />
                </div>
                <div className="flex flex-col">
                    <span className="text-sm font-bold text-white group-hover:text-green-300 transition-colors">{task.title}</span>
                    <span className="text-[10px] font-mono text-green-400 font-bold">+{task.reward.toLocaleString()} FROST</span>
                </div>
            </div>

            <div className="flex items-center">
                {task.isCompleted ? (
                    <CheckCircle2 size={20} className="text-green-500" />
                ) : (
                    <button className="px-3 py-1.5 bg-white/5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white border border-white/5 group-hover:bg-white/10 flex items-center gap-1">
                        Start <ChevronRight size={10} />
                    </button>
                )}
            </div>
        </div>
    );
}
