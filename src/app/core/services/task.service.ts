import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { TaskData } from '../../shared/common/task-creation-dialog/task-creation-dialog.component';

export type TaskType = 'url_submission' | 'image_submission' | 'document_submission' | 'text_submission' | 'video_submission' | 'social_media_submission' | 'blog_submission' | 'general';

export interface Task extends TaskData {
    id: string;
    createdAt: Date;
    status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
    assigneeEmail?: string;
    taskType?: TaskType;
    submission?: {
        date: Date;
        note: string;
        url?: string;
        imageUrl?: string;
        documentUrl?: string;
        videoUrl?: string;
        socialMediaUrl?: string;
        blogUrl?: string;
        link?: string; // For backward compatibility
    };
}

@Injectable({
    providedIn: 'root'
})
export class TaskService {
    private tasks = new BehaviorSubject<Task[]>([
        // Mock initial tasks for Client
        {
            id: '1',
            taskName: 'Keyword Research for Client A',
            description: 'Find high volume keywords for the new campaign.',
            status: 'PENDING',
            dueDate: new Date(),
            priority: 'High',
            createdAt: new Date(),
            assigneeEmail: 'client@test.com'
        },
        {
            id: '2',
            taskName: 'On-Page Optimization',
            description: 'Optimize meta tags and headings for the landing page.',
            status: 'IN_PROGRESS',
            dueDate: new Date(),
            priority: 'Normal',
            createdAt: new Date(),
            assigneeEmail: 'client@test.com'
        },
        // Employee tasks - Daily/Weekly tasks
        {
            id: '3',
            taskName: 'URL Submission - Directory Listings',
            description: 'Submit website URLs to 10 high-authority directory listing websites. Ensure NAP consistency across all submissions.',
            status: 'PENDING',
            dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
            priority: 'High',
            createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
            project: 'SEO Optimization Project',
            assigneeEmail: 'employee@test.com',
            taskType: 'url_submission'
        },
        {
            id: '4',
            taskName: 'Image Submission - Social Media Graphics',
            description: 'Create and submit optimized social media graphics with proper alt text and SEO-friendly filenames. Submit to image directories.',
            status: 'IN_PROGRESS',
            dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
            priority: 'Normal',
            createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
            project: 'Local Business SEO',
            assigneeEmail: 'employee@test.com',
            taskType: 'image_submission'
        },
        {
            id: '5',
            taskName: 'Document Submission - SEO Report',
            description: 'Create and submit comprehensive SEO audit report document. Include all findings and recommendations in PDF format.',
            status: 'PENDING',
            dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
            priority: 'High',
            createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
            project: 'Tech Startup SEO',
            assigneeEmail: 'employee@test.com',
            taskType: 'document_submission'
        },
        {
            id: '6',
            taskName: 'URL Submission - Article Directories',
            description: 'Submit article URLs to 5 major article directories. Ensure proper formatting and keyword optimization.',
            status: 'COMPLETED',
            dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
            priority: 'Normal',
            createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), // 10 days ago
            project: 'E-commerce Website',
            assigneeEmail: 'employee@test.com',
            taskType: 'url_submission',
            submission: {
                date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
                note: 'Successfully submitted 5 article URLs to major directories. All submissions approved and live.',
                url: 'https://example.com/article-directories'
            }
        },
        {
            id: '7',
            taskName: 'Image Submission - Product Images',
            description: 'Optimize and submit product images with proper alt tags and SEO-friendly filenames. Submit to image search engines.',
            status: 'COMPLETED',
            dueDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
            priority: 'High',
            createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000), // 12 days ago
            project: 'Local Business SEO',
            assigneeEmail: 'employee@test.com',
            taskType: 'image_submission',
            submission: {
                date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
                note: 'Optimized and submitted 25 product images. All images have proper alt text and are indexed in image search engines.',
                imageUrl: 'https://example.com/product-images-gallery'
            }
        },
        {
            id: '8',
            taskName: 'Text Submission - Blog Content',
            description: 'Write and submit SEO-optimized blog content. Ensure proper keyword density and readability.',
            status: 'PENDING',
            dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
            priority: 'Normal',
            createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
            project: 'Blog Website',
            assigneeEmail: 'employee@test.com',
            taskType: 'text_submission'
        },
        {
            id: '9',
            taskName: 'URL Submission - Social Bookmarking',
            description: 'Submit website URLs to 15 social bookmarking sites. Ensure proper categorization and tags.',
            status: 'IN_PROGRESS',
            dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000), // 4 days from now
            priority: 'High',
            createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
            project: 'Corporate Website',
            assigneeEmail: 'employee@test.com',
            taskType: 'url_submission'
        },
        {
            id: '10',
            taskName: 'Document Submission - Analysis Report',
            description: 'Create and submit competitor analysis report in PDF format. Include charts, graphs, and detailed recommendations.',
            status: 'COMPLETED',
            dueDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
            priority: 'High',
            createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000), // 15 days ago
            project: 'Healthcare SEO Campaign',
            assigneeEmail: 'employee@test.com',
            taskType: 'document_submission',
            submission: {
                date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
                note: 'Completed comprehensive competitor analysis. Identified 50+ keyword opportunities and analyzed backlink profiles. Report includes actionable recommendations.',
                documentUrl: 'https://example.com/competitor-analysis-report.pdf'
            }
        },
        {
            id: '11',
            taskName: 'Image Submission - Infographics',
            description: 'Create and submit SEO-optimized infographics with proper alt text. Submit to infographic directories.',
            status: 'PENDING',
            dueDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000), // 6 days from now
            priority: 'Normal',
            createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
            project: 'Portfolio Website',
            assigneeEmail: 'employee@test.com',
            taskType: 'image_submission'
        },
        {
            id: '12',
            taskName: 'Text Submission - Meta Descriptions',
            description: 'Write and submit optimized meta descriptions for 20 key pages. Ensure proper length and keyword inclusion.',
            status: 'COMPLETED',
            dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
            priority: 'Normal',
            createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000), // 9 days ago
            project: 'SEO Optimization Project',
            assigneeEmail: 'employee@test.com',
            taskType: 'text_submission',
            submission: {
                date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
                note: 'Completed meta descriptions for all 20 pages. All descriptions are within 155 characters and include target keywords.',
                link: 'https://example.com/meta-descriptions'
            }
        }
    ]);

    tasks$ = this.tasks.asObservable();

    addTask(taskData: TaskData): void {
        const currentTasks = this.tasks.value;
        const newTask: Task = {
            ...taskData,
            id: Math.random().toString(36).substr(2, 9),
            createdAt: new Date(),
            status: 'PENDING',
            // By default assigning to client@test.com for demo purposes if not specified
            assigneeEmail: 'client@test.com',
            taskType: (taskData.taskType as TaskType) || 'general'
        };
        this.tasks.next([newTask, ...currentTasks]);
    }

    submitTask(taskId: string, submission: { note: string, url?: string, imageUrl?: string, documentUrl?: string, videoUrl?: string, socialMediaUrl?: string, blogUrl?: string, link?: string }): void {
        const currentTasks = this.tasks.value;
        const updatedTasks = currentTasks.map(task => {
            if (task.id === taskId) {
                return {
                    ...task,
                    status: 'COMPLETED' as const,
                    submission: {
                        ...submission,
                        date: new Date()
                    }
                };
            }
            return task;
        });
        this.tasks.next(updatedTasks);
    }

    getTasksForUser(email: string): Observable<Task[]> {
        // filtering logic would normally be here, but we'll return all for now or filter
        // returning observable of filtered list
        return new BehaviorSubject(this.tasks.value.filter(t => t.assigneeEmail === email || !t.assigneeEmail)).asObservable();
    }
}
