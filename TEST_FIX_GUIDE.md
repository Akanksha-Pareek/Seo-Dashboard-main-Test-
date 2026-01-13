# Test Fix Guide

## Common Test Failures and Solutions

### 1. Missing HttpClient Provider

**Error:** `No provider found for '_HttpClient'`

**Solution:** Add `provideHttpClient()` and `provideHttpClientTesting()` to your test providers.

**Example:**
```typescript
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideTestProviders } from '../test-setup';

beforeEach(() => {
  TestBed.configureTestingModule({
    imports: [YourComponent],
    providers: provideTestProviders()
  });
});
```

### 2. Missing ActivatedRoute Provider

**Error:** `No provider found for 'ActivatedRoute'`

**Solution:** Use the `createMockActivatedRoute()` helper from `test-setup.ts`:

```typescript
import { createMockActivatedRoute } from '../test-setup';

beforeEach(() => {
  TestBed.configureTestingModule({
    imports: [YourComponent],
    providers: [
      ...provideTestProviders(),
      {
        provide: ActivatedRoute,
        useValue: createMockActivatedRoute({ id: '123' }) // Custom params
      }
    ]
  });
});
```

### 3. Mock Service Methods Not Working

**Error:** `this.apiService.getRegions is not a function`

**Solution:** Properly mock the service methods:

```typescript
import { createMockApiService } from '../test-setup';
import { of } from 'rxjs';

const mockApiService = createMockApiService();
// Or manually:
const mockApiService = {
  getRegions: jasmine.createSpy('getRegions').and.returnValue(of([])),
  getAllCountriesWithData: jasmine.createSpy('getAllCountriesWithData').and.returnValue(of([])),
  // ... other methods
};

beforeEach(() => {
  TestBed.configureTestingModule({
    imports: [YourComponent],
    providers: [
      ...provideTestProviders(),
      { provide: ApiService, useValue: mockApiService }
    ]
  });
});
```

### 4. Complete Example Test File

```typescript
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTestProviders, createMockActivatedRoute, createMockApiService } from '../test-setup';
import { YourComponent } from './your.component';
import { ApiService } from '../services/api.service';
import { ActivatedRoute } from '@angular/router';

describe('YourComponent', () => {
  let component: YourComponent;
  let fixture: ComponentFixture<YourComponent>;
  let mockApiService: any;

  beforeEach(async () => {
    mockApiService = createMockApiService();

    await TestBed.configureTestingModule({
      imports: [YourComponent],
      providers: [
        ...provideTestProviders(),
        { provide: ApiService, useValue: mockApiService },
        {
          provide: ActivatedRoute,
          useValue: createMockActivatedRoute({ id: '123' })
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(YourComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
```

## Quick Fix Checklist

For each failing test file:

1. ✅ Import `provideTestProviders` from `test-setup.ts`
2. ✅ Add `provideTestProviders()` to TestBed providers
3. ✅ Mock services that use HttpClient (ApiService, etc.)
4. ✅ Provide ActivatedRoute if component uses it
5. ✅ Ensure all service methods return Observables (use `of()` from rxjs)

## Files Created

- `src/test-setup.ts` - Common test providers and helpers
- `tsconfig.spec.json` - TypeScript config for tests
- Updated `angular.json` - Added test configuration
