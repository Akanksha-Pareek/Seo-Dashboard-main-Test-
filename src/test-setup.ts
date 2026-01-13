import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';

/**
 * Common test providers for Angular 21 standalone components
 * Use this in your spec files to provide HttpClient and other common dependencies
 * 
 * Example usage:
 * ```typescript
 * beforeEach(() => {
 *   TestBed.configureTestingModule({
 *     imports: [YourComponent],
 *     providers: provideTestProviders()
 *   });
 * });
 * ```
 */
export function provideTestProviders() {
  return [
    provideHttpClient(),
    provideHttpClientTesting(),
    provideRouter([]),
    {
      provide: ActivatedRoute,
      useValue: {
        snapshot: {
          paramMap: {
            get: (key: string) => null,
            has: (key: string) => false,
            keys: []
          },
          queryParamMap: {
            get: (key: string) => null,
            has: (key: string) => false,
            keys: []
          },
          params: {},
          queryParams: {},
          data: {}
        },
        paramMap: of({
          get: (key: string) => null,
          has: (key: string) => false,
          keys: []
        }),
        queryParamMap: of({
          get: (key: string) => null,
          has: (key: string) => false,
          keys: []
        }),
        params: of({}),
        queryParams: of({}),
        data: of({})
      }
    },
    {
      provide: Router,
      useValue: {
        navigate: jasmine.createSpy('navigate'),
        navigateByUrl: jasmine.createSpy('navigateByUrl'),
        url: '/',
        events: of({}),
        routerState: {
          snapshot: {
            url: '/',
            root: {}
          }
        }
      }
    }
  ];
}

/**
 * Create a mock ActivatedRoute with custom params
 */
export function createMockActivatedRoute(params: any = {}, queryParams: any = {}, data: any = {}) {
  return {
    snapshot: {
      paramMap: {
        get: (key: string) => params[key] || null,
        has: (key: string) => key in params,
        keys: Object.keys(params)
      },
      queryParamMap: {
        get: (key: string) => queryParams[key] || null,
        has: (key: string) => key in queryParams,
        keys: Object.keys(queryParams)
      },
      params,
      queryParams,
      data
    },
    paramMap: of({
      get: (key: string) => params[key] || null,
      has: (key: string) => key in params,
      keys: Object.keys(params)
    }),
    queryParamMap: of({
      get: (key: string) => queryParams[key] || null,
      has: (key: string) => key in queryParams,
      keys: Object.keys(queryParams)
    }),
    params: of(params),
    queryParams: of(queryParams),
    data: of(data)
  };
}

/**
 * Create a mock ApiService
 */
export function createMockApiService() {
  return {
    getRegions: jasmine.createSpy('getRegions').and.returnValue(of([])),
    getAllCountriesWithData: jasmine.createSpy('getAllCountriesWithData').and.returnValue(of([])),
    getPlansData: jasmine.createSpy('getPlansData').and.returnValue(of([])),
    // Add other common API methods
    get: jasmine.createSpy('get').and.returnValue(of({})),
    post: jasmine.createSpy('post').and.returnValue(of({})),
    put: jasmine.createSpy('put').and.returnValue(of({})),
    delete: jasmine.createSpy('delete').and.returnValue(of({})),
    patch: jasmine.createSpy('patch').and.returnValue(of({})),
  };
}

/**
 * Global test configuration
 * This sets up common providers that most tests need
 */
export function configureTestBed(component: any, additionalProviders: any[] = []) {
  TestBed.configureTestingModule({
    imports: [component],
    providers: [
      ...provideTestProviders(),
      ...additionalProviders
    ]
  });
}
