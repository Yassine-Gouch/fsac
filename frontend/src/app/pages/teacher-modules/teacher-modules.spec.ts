import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TeacherModules } from './teacher-modules';

describe('TeacherModules', () => {
  let component: TeacherModules;
  let fixture: ComponentFixture<TeacherModules>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeacherModules],
    }).compileComponents();

    fixture = TestBed.createComponent(TeacherModules);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
