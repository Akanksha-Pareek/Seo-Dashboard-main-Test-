# Test Setup Guide

## Problem
Many tests are failing with errors like:
- `No provider found for '_HttpClient'`
- `No provider found for 'ActivatedRoute'`

## Solution
Use the `provideTestProviders()` function from `src/test-setup.ts` in your test files.

## Usage

### Basic Example

```typescript
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTestProviders } from '../test-setup';
import { YourComponent } from './your.component';

describe('YourComponent', () => {
  let component: YourComponent;
  let fixture: ComponentFixture<YourComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [YourComponent],
      providers: provideTestProviders()
    });
    fixture = TestBed.createComponent(YourComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
```

### With Custom ActivatedRoute

```typescript
import { provideTestProviders, createMockActivatedRoute } from '../test-setup';

beforeEach(() => {
  TestBed.configureTestingModule({
    imports: [YourComponent],
    providers: [
      ...provideTestProviders(),
      {
        provide: ActivatedRoute,
        useValue: createMockActivatedRoute({ id: '123' })
      }
    ]
  });
});
```

### With Mock Services

```typescript
import { provideTestProviders, createMockApiService } from '../test-setup';

beforeEach(() => {
  const mockApiService = createMockApiService();
  
  TestBed.configureTestingModule({
    imports: [YourComponent],
    providers: [
      ...provideTestProviders(),
      {
        provide: ApiService,
        useValue: mockApiService
      }
    ]
  });
});
```

## What's Included

The `provideTestProviders()` function provides:
- `HttpClient` (via `provideHttpClient()`)
- `HttpClientTesting` (via `provideHttpClientTesting()`)
- `Router` (via `provideRouter([])`)
- `ActivatedRoute` (mock with empty params)

## Helper Functions

- `provideTestProviders()` - Provides all common test dependencies
- `createMockActivatedRoute(params, queryParams, data)` - Creates a mock ActivatedRoute
- `createMockApiService()` - Creates a mock ApiService with common methods

## Fixing Existing Tests

For each failing test file, add this import and use it in `beforeEach`:

```typescript
import { provideTestProviders } from '../path/to/test-setup';

beforeEach(() => {
  TestBed.configureTestingModule({
    imports: [YourComponent],
    providers: provideTestProviders()  // Add this line
  });
});
```
