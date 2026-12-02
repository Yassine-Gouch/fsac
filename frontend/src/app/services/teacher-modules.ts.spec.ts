import { TestBed } from '@angular/core/testing';
import { TeacherModulesTs } from './teacher-modules.ts';

describe('TeacherModulesTs', () => {
  let service: TeacherModulesTs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TeacherModulesTs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
