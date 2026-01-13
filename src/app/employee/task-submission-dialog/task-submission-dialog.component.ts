import { Component, Inject, ChangeDetectionStrategy, ChangeDetectorRef, OnInit } from '@angular/core';
import { CommonModule, AsyncPipe, NgIf } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { POLYMORPHEUS_CONTEXT } from '@taiga-ui/polymorpheus';
import { TuiDialogContext, TuiButton, TuiError, TuiIcon, TuiLabel, TuiTextfield, TuiTitle, TuiLink } from '@taiga-ui/core';
import { TuiFieldErrorPipe, TuiInputFiles, TuiFiles, TuiFile, type TuiFileLike, TuiFileRejectedPipe, TuiAvatar, TuiTextarea } from '@taiga-ui/kit';
import { TuiForm, TuiHeader } from '@taiga-ui/layout';
import { EmployeeTask } from '../employee.component';
import { finalize, map, type Observable, of, Subject, switchMap, timer } from 'rxjs';

export interface TaskSubmissionData {
  note: string;
  url?: string;
  imageUrl?: string;
  documentUrl?: string;
  videoUrl?: string;
  socialMediaUrl?: string;
  blogUrl?: string;
  imageFile?: File | TuiFileLike;
  documentFile?: File | TuiFileLike;
  videoFile?: File | TuiFileLike;
  link?: string; // For backward compatibility
}

@Component({
  selector: 'app-task-submission-dialog',
  standalone: true,
  imports: [
    CommonModule,
    NgIf,
    AsyncPipe,
    FormsModule,
    ReactiveFormsModule,
    TuiForm,
    TuiHeader,
    TuiButton,
    TuiError,
    TuiIcon,
    TuiLabel,
    TuiTextfield,
    
    TuiTitle,
    TuiLink,
    TuiFieldErrorPipe,
    TuiInputFiles,
    TuiFiles,
    TuiFile,
    TuiAvatar,
    TuiTextarea
    
  ],
  templateUrl: './task-submission-dialog.component.html',
  styleUrls: ['./task-submission-dialog.component.scss'],
   changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskSubmissionDialogComponent implements OnInit {
  // File upload controls
  protected readonly imageFileControl = new FormControl<TuiFileLike | null>(null);
  protected readonly documentFileControl = new FormControl<TuiFileLike | null>(null);
  protected readonly videoFileControl = new FormControl<TuiFileLike | null>(null);

  protected readonly failedFiles$ = new Subject<TuiFileLike | null>();
  protected readonly loadingFiles$ = new Subject<TuiFileLike | null>();
  protected readonly loadedImageFiles$ = this.imageFileControl.valueChanges.pipe(
    switchMap((file) => this.processFile(file)),
  );
  protected readonly loadedDocumentFiles$ = this.documentFileControl.valueChanges.pipe(
    switchMap((file) => this.processFile(file)),
  );
  protected readonly loadedVideoFiles$ = this.videoFileControl.valueChanges.pipe(
    switchMap((file) => this.processFile(file)),
  );

  taskSubmissionForm = new FormGroup({
    note: new FormControl('', [Validators.required, Validators.minLength(10)]),
    url: new FormControl('', []),
    imageUrl: new FormControl('', []),
    documentUrl: new FormControl('', []),
    videoUrl: new FormControl('', []),
    socialMediaUrl: new FormControl('', []),
    blogUrl: new FormControl('', []),
    imageFile: this.imageFileControl,
    documentFile: this.documentFileControl,
    videoFile: this.videoFileControl,
    link: new FormControl('', []) // For backward compatibility
  });

  constructor(
    @Inject(POLYMORPHEUS_CONTEXT)
    private readonly context: TuiDialogContext<TaskSubmissionData | null, { task: EmployeeTask }>,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    // Log for debugging
    console.log('TaskSubmissionDialogComponent initialized', {
      task: this.task,
      taskType: this.taskType,
      isUrlSubmission: this.isUrlSubmission,
      isImageSubmission: this.isImageSubmission,
      isDocumentSubmission: this.isDocumentSubmission,
      isTextSubmission: this.isTextSubmission,
      formValid: this.taskSubmissionForm.valid
    });
    
    // Ensure change detection runs after initialization
    setTimeout(() => {
      this.updateValidators();
      this.cdr.markForCheck();
      this.cdr.detectChanges();
    }, 0);
    this.taskSubmissionForm.valueChanges.subscribe(() => {
  this.cdr.markForCheck();
});

  }

  private updateValidators(): void {
    // Update validators based on task type
    if (this.isUrlSubmission) {
      this.taskSubmissionForm.get('url')?.setValidators([Validators.required]);
    } else if (this.isImageSubmission) {
      // For image submission, either file upload or URL is required
      // We'll validate at form level
      this.taskSubmissionForm.get('imageUrl')?.setValidators([]);
      this.taskSubmissionForm.get('imageFile')?.setValidators([]);
    } else if (this.isDocumentSubmission) {
      // For document submission, either file upload or URL is required
      // We'll validate at form level
      this.taskSubmissionForm.get('documentUrl')?.setValidators([]);
      this.taskSubmissionForm.get('documentFile')?.setValidators([]);
    } else if (this.isVideoSubmission) {
      this.taskSubmissionForm.get('videoUrl')?.setValidators([]);
      this.taskSubmissionForm.get('videoFile')?.setValidators([]);
    } else if (this.isSocialMediaSubmission) {
      this.taskSubmissionForm.get('socialMediaUrl')?.setValidators([Validators.required]);
    } else if (this.isBlogSubmission) {
      this.taskSubmissionForm.get('blogUrl')?.setValidators([Validators.required]);
    }
    this.taskSubmissionForm.updateValueAndValidity();
  }

  get isFormValid(): boolean {
    if (!this.taskSubmissionForm.get('note')?.valid) {
      return false;
    }

    // Custom validation based on task type
    if (this.isUrlSubmission) {
      return !!this.taskSubmissionForm.get('url')?.value;
    } else if (this.isImageSubmission) {
      const hasFile = !!this.imageFileControl.value;
      const hasUrl = !!this.taskSubmissionForm.get('imageUrl')?.value?.trim();
      return hasFile || hasUrl;
    } else if (this.isDocumentSubmission) {
      const hasFile = !!this.documentFileControl.value;
      const hasUrl = !!this.taskSubmissionForm.get('documentUrl')?.value?.trim();
      return hasFile || hasUrl;
    } else if (this.isVideoSubmission) {
      const hasFile = !!this.videoFileControl.value;
      const hasUrl = !!this.taskSubmissionForm.get('videoUrl')?.value?.trim();
      return hasFile || hasUrl;
    } else if (this.isSocialMediaSubmission) {
      return !!this.taskSubmissionForm.get('socialMediaUrl')?.value?.trim();
    } else if (this.isBlogSubmission) {
      return !!this.taskSubmissionForm.get('blogUrl')?.value?.trim();
    }

    return this.taskSubmissionForm.valid;
  }

  protected processFile(file: TuiFileLike | null): Observable<TuiFileLike | null> {
    this.failedFiles$.next(null);

    if (!file) {
      return of(null);
    }

    this.loadingFiles$.next(file);

    return timer(500).pipe(
      map(() => file),
      finalize(() => this.loadingFiles$.next(null)),
    );
  }

  protected removeImageFile(): void {
    this.imageFileControl.setValue(null);
    this.cdr.markForCheck();
  }

  protected removeDocumentFile(): void {
    this.documentFileControl.setValue(null);
    this.cdr.markForCheck();
  }

  protected removeVideoFile(): void {
    this.videoFileControl.setValue(null);
    this.cdr.markForCheck();
  }

  get task(): EmployeeTask {
    const task = this.context.data?.task;
    if (!task) {
      console.error('Task data not found in dialog context');
      return {
        id: '',
        taskName: 'Unknown Task',
        description: '',
        projectName: '',
        status: 'PENDING',
        priority: 'Normal',
        dueDate: new Date(),
        assignedDate: new Date()
      } as EmployeeTask;
    }
    return task;
  }

  get taskType(): string {
    // Get task type from task data - we'll need to add this to EmployeeTask interface
    return (this.task as any).taskType || 'general';
  }

  get isUrlSubmission(): boolean {
    return this.taskType === 'url_submission';
  }

  get isImageSubmission(): boolean {
    return this.taskType === 'image_submission';
  }

  get isDocumentSubmission(): boolean {
    return this.taskType === 'document_submission';
  }

  get isTextSubmission(): boolean {
    return this.taskType === 'text_submission';
  }

  get isVideoSubmission(): boolean {
    return this.taskType === 'video_submission';
  }

  get isSocialMediaSubmission(): boolean {
    return this.taskType === 'social_media_submission';
  }

  get isBlogSubmission(): boolean {
    return this.taskType === 'blog_submission';
  }

  close(): void {
    this.context.completeWith(null);
  }

  submit(): void {
    if (this.taskSubmissionForm.valid) {
      const formValue = this.taskSubmissionForm.value;
      
      // Convert file to URL if file is uploaded (in real app, you'd upload to server first)
      let imageUrl = formValue.imageUrl;
      let documentUrl = formValue.documentUrl;
      let videoUrl = formValue.videoUrl;
      
      if (formValue.imageFile && !imageUrl) {
        // In real app, upload file to server and get URL
        // For now, create object URL for preview
        imageUrl = formValue.imageFile instanceof File 
          ? URL.createObjectURL(formValue.imageFile) 
          : (formValue.imageFile as any)?.name || '';
      }
      
      if (formValue.documentFile && !documentUrl) {
        // In real app, upload file to server and get URL
        // For now, create object URL for preview
        documentUrl = formValue.documentFile instanceof File 
          ? URL.createObjectURL(formValue.documentFile) 
          : (formValue.documentFile as any)?.name || '';
      }

      if (formValue.videoFile && !videoUrl) {
        // In real app, upload file to server and get URL
        // For now, create object URL for preview
        videoUrl = formValue.videoFile instanceof File 
          ? URL.createObjectURL(formValue.videoFile) 
          : (formValue.videoFile as any)?.name || '';
      }
      
      this.context.completeWith({
        note: formValue.note || '',
        url: formValue.url || undefined,
        imageUrl: imageUrl || undefined,
        documentUrl: documentUrl || undefined,
        videoUrl: videoUrl || formValue.videoUrl || undefined,
        socialMediaUrl: formValue.socialMediaUrl || undefined,
        blogUrl: formValue.blogUrl || undefined,
        imageFile: formValue.imageFile || undefined,
        documentFile: formValue.documentFile || undefined,
        videoFile: formValue.videoFile || undefined,
        link: formValue.link || formValue.url || imageUrl || documentUrl || videoUrl || formValue.socialMediaUrl || formValue.blogUrl || undefined
      });
    }
  }
}

