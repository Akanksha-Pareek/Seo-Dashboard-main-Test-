import {
  ChangeDetectionStrategy,
  Component,
  Inject,
  signal,
  ChangeDetectorRef,
} from '@angular/core';
import {
  CommonModule,
  NgIf,
  AsyncPipe,
} from '@angular/common';
import {
  FormControl,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  FormsModule,
} from '@angular/forms';
import {
  TuiButton,
  TuiTitle,
  TuiError,
  TuiIcon,
  TuiLabel,
  TuiTextfield,
  TuiDialogContext,
  TuiLink,
} from '@taiga-ui/core';
import {
  TuiInputFiles,
  TuiFiles,
  TuiFile,
  type TuiFileLike,
  TuiFileRejectedPipe,
  TuiFieldErrorPipe,
  TuiAvatar,
  TuiTextarea
} from '@taiga-ui/kit';
import {
  TuiHeader,
  TuiForm,
} from '@taiga-ui/layout';
import { POLYMORPHEUS_CONTEXT } from '@taiga-ui/polymorpheus';
import { finalize, map, type Observable, of, Subject, switchMap, timer } from 'rxjs';
import { InputHeading } from '../input-heading/input-heading.component';

export interface ReviewData {
  image?: TuiFileLike | File | null;
  comment?: string;
}

@Component({
  standalone: true,
  selector: 'app-review-dialog',
  templateUrl: './review-dialog.component.html',
  styleUrls: ['./review-dialog.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    NgIf,
    AsyncPipe,
    FormsModule,
    ReactiveFormsModule,
    TuiButton,
    TuiHeader,
    TuiTitle,
    TuiIcon,
    TuiLabel,
    TuiTextfield,
    TuiError,
    TuiLink,
    TuiForm,
    TuiInputFiles,
    TuiFiles,
    TuiFile,
    TuiFileRejectedPipe,
    TuiFieldErrorPipe,
    TuiAvatar,
    InputHeading,
    TuiTextarea,
  ],
})
export class ReviewDialogComponent {
  protected readonly imageControl = new FormControl<TuiFileLike | null>(
    null,
    Validators.required,
  );

  protected readonly reviewForm = new FormGroup({
    image: this.imageControl,
    comment: new FormControl('', Validators.required),
  });

  protected readonly failedFiles$ = new Subject<TuiFileLike | null>();
  protected readonly loadingFiles$ = new Subject<TuiFileLike | null>();
  protected readonly loadedFiles$ = this.imageControl.valueChanges.pipe(
    switchMap((file) => this.processFile(file)),
  );

  constructor(
    @Inject(POLYMORPHEUS_CONTEXT)
    private readonly context: TuiDialogContext<ReviewData | null, ReviewData | undefined>,
    private readonly cdr: ChangeDetectorRef,
  ) {}

  protected processFile(file: TuiFileLike | null): Observable<TuiFileLike | null> {
    this.failedFiles$.next(null);

    if (this.imageControl.invalid || !file) {
      return of(null);
    }

    this.loadingFiles$.next(file);

    return timer(1000).pipe(
      map(() => {
        if (Math.random() > 0.5) {
          return file;
        }

        this.failedFiles$.next(file);
        return null;
      }),
      finalize(() => this.loadingFiles$.next(null)),
    );
  }

  protected removeFile(): void {
    this.imageControl.setValue(null);
    this.cdr.detectChanges();
  }

  protected submit(): void {
    if (this.reviewForm.valid) {
      const reviewData: ReviewData = {
        image: this.imageControl.value,
        comment: this.reviewForm.get('comment')?.value || '',
      };
      this.context.completeWith(reviewData);
    }
  }

  protected cancel(): void {
    this.context.completeWith(null);
  }
}

