import React, { useState } from 'react';
import { Plus, MoreHorizontal, Calendar } from 'lucide-react';
import {
    DndContext,
    DragOverlay,
    closestCorners,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    type DragStartEvent,
    type DragOverEvent,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
    useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Project } from '../types';
import PageTransition from '../components/PageTransition';

import { getProjects, createProject, updateProject, deleteProject } from '../api/projects';
import ProjectModal from '../components/ProjectModal';
import { useNotification } from '../context/NotificationContext';

const SortableProjectCard = ({ project }: { project: Project }) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: project.id, data: { type: 'Project', project } });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            className="cursor-grab rounded-lg bg-white p-4 shadow-sm ring-1 ring-gray-900/5 hover:shadow-md dark:bg-gray-800 dark:ring-gray-700 active:cursor-grabbing"
        >
            <div className="flex items-start justify-between">
                <h4 className="font-medium text-gray-900 dark:text-white">{project.name}</h4>
                <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                    <MoreHorizontal className="h-4 w-4" />
                </button>
            </div>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                {project.description}
            </p>

            <div className="mt-4">
                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                </div>
                <div className="mt-1 h-1.5 w-full rounded-full bg-gray-100 dark:bg-gray-700">
                    <div
                        className="h-1.5 rounded-full bg-primary-600"
                        style={{ width: `${project.progress}%` }}
                    />
                </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4 dark:border-gray-700">
                <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                        <img
                            key={i}
                            className="h-6 w-6 rounded-full ring-2 ring-white dark:ring-gray-800"
                            src={`https://ui-avatars.com/api/?name=User+${i}&background=random`}
                            alt=""
                        />
                    ))}
                </div>
                <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                    <Calendar className="mr-1 h-3 w-3" />
                    {project.dueDate}
                </div>
            </div>
        </div>
    );
};

const Projects: React.FC = () => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [activeId, setActiveId] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | undefined>(undefined);
    const { addNotification } = useNotification();

    const fetchProjects = async () => {
        try {
            const data = await getProjects();
            setProjects(data);
        } catch (error) {
            console.error(error);
            addNotification('error', 'Failed to fetch projects');
        }
    };

    React.useEffect(() => {
        fetchProjects();
    }, []);

    const handleCreateProject = async (data: Omit<Project, 'id' | 'assignees'>) => {
        const newProject: Project = {
            id: crypto.randomUUID(),
            ...data,
            assignees: [],
        };
        try {
            await createProject(newProject);
            setProjects([...projects, newProject]);
            setIsModalOpen(false);
            addNotification('success', 'Project created successfully');
        } catch (error) {
            console.error(error);
            addNotification('error', 'Failed to create project');
        }
    };

    const handleUpdateProject = async (data: Omit<Project, 'id' | 'assignees'>) => {
        if (!editingProject) return;
        const updatedProject = { ...editingProject, ...data };
        try {
            await updateProject(updatedProject);
            setProjects(projects.map(p => p.id === editingProject.id ? updatedProject : p));
            setIsModalOpen(false);
            setEditingProject(undefined);
            addNotification('success', 'Project updated successfully');
        } catch (error) {
            console.error(error);
            addNotification('error', 'Failed to update project');
        }
    };

    const openCreateModal = () => {
        setEditingProject(undefined);
        setIsModalOpen(true);
    };

    const columns = [
        { id: 'todo', label: 'To Do', color: 'bg-gray-100 dark:bg-gray-800' },
        { id: 'in-progress', label: 'In Progress', color: 'bg-blue-50 dark:bg-blue-900/20' },
        { id: 'review', label: 'Review', color: 'bg-yellow-50 dark:bg-yellow-900/20' },
        { id: 'done', label: 'Done', color: 'bg-green-50 dark:bg-green-900/20' },
    ];

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const getProjectsByStatus = (status: string) => {
        return projects.filter((project) => project.status === status);
    };

    const handleDragStart = (event: DragStartEvent) => {
        setActiveId(event.active.id as string);
    };

    const handleDragOver = (event: DragOverEvent) => {
        const { active, over } = event;
        if (!over) return;

        const activeId = active.id;
        const overId = over.id;

        if (activeId === overId) return;

        const isActiveAProject = active.data.current?.type === 'Project';
        const isOverAProject = over.data.current?.type === 'Project';

        if (!isActiveAProject) return;

        // Dropping a Project over another Project
        if (isActiveAProject && isOverAProject) {
            setProjects((projects) => {
                const activeIndex = projects.findIndex((p) => p.id === activeId);
                const overIndex = projects.findIndex((p) => p.id === overId);

                if (projects[activeIndex].status !== projects[overIndex].status) {
                    const newProjects = [...projects];
                    newProjects[activeIndex] = { ...newProjects[activeIndex], status: projects[overIndex].status };
                    // We need to persist this change. Since drag over happens frequently, 
                    // we usually wait for drag end. But for visual feedback we update state here.
                    return arrayMove(newProjects, activeIndex, overIndex - 1);
                }

                return arrayMove(projects, activeIndex, overIndex);
            });
        }

        const isOverAColumn = columns.some((col) => col.id === overId);

        // Dropping a Project over a Column
        if (isActiveAProject && isOverAColumn) {
            setProjects((projects) => {
                const activeIndex = projects.findIndex((p) => p.id === activeId);
                const newProjects = [...projects];
                if (newProjects[activeIndex].status !== overId) {
                    newProjects[activeIndex] = { ...newProjects[activeIndex], status: overId as Project['status'] };
                }
                return arrayMove(newProjects, activeIndex, activeIndex);
            });
        }
    };

    const handleDragEnd = async (event: any) => {
        const { active, over } = event;
        setActiveId(null);

        if (!over) return;

        const activeId = active.id;
        const project = projects.find(p => p.id === activeId);

        if (project) {
            const currentProject = projects.find(p => p.id === activeId);
            if (currentProject) {
                try {
                    await updateProject(currentProject);
                } catch (error) {
                    console.error("Failed to update project status", error);
                    addNotification('error', 'Failed to save project status');
                    fetchProjects(); // Revert on error
                }
            }
        }
    };

    return (
        <PageTransition>
            <div className="h-full flex flex-col space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Projects</h1>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            Track and manage your team's projects.
                        </p>
                    </div>
                    <button
                        onClick={openCreateModal}
                        className="flex items-center rounded-md bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                    >
                        <Plus className="mr-2 h-4 w-4" />
                        New Project
                    </button>
                </div>

                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCorners}
                    onDragStart={handleDragStart}
                    onDragOver={handleDragOver}
                    onDragEnd={handleDragEnd}
                >
                    <div className="flex-1 overflow-x-auto pb-4">
                        <div className="flex h-full min-w-max gap-6">
                            {columns.map((column) => (
                                <div key={column.id} className="flex w-80 flex-col rounded-lg bg-gray-50 dark:bg-gray-900/50">
                                    <div className="flex items-center justify-between p-4">
                                        <h3 className="font-medium text-gray-900 dark:text-white">{column.label}</h3>
                                        <span className="rounded-full bg-gray-200 px-2 py-0.5 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-400">
                                            {getProjectsByStatus(column.id).length}
                                        </span>
                                    </div>

                                    <div className="flex-1 space-y-4 overflow-y-auto p-4">
                                        <SortableContext
                                            id={column.id}
                                            items={getProjectsByStatus(column.id).map((p) => p.id)}
                                            strategy={verticalListSortingStrategy}
                                        >
                                            {getProjectsByStatus(column.id).map((project) => (
                                                <SortableProjectCard key={project.id} project={project} />
                                            ))}
                                        </SortableContext>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <DragOverlay>
                        {activeId ? (
                            <div className="opacity-80 rotate-2">
                                <SortableProjectCard
                                    project={projects.find((p) => p.id === activeId)!}
                                />
                            </div>
                        ) : null}
                    </DragOverlay>
                </DndContext>

                {isModalOpen && (
                    <ProjectModal
                        isOpen={isModalOpen}
                        onClose={() => setIsModalOpen(false)}
                        onSubmit={editingProject ? handleUpdateProject : handleCreateProject}
                        project={editingProject}
                    />
                )}
            </div>
        </PageTransition>
    );
};

export default Projects;
