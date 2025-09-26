import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';

import { StudentListComponent } from '../student-list/student-list.component';
import { StudentFormComponent } from '../student-form/student-form.component';
import { StudentService } from '../service/student.service';

describe('StudentListComponent', () => {
  let component: StudentListComponent;
  let fixture: ComponentFixture<StudentListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsModule, ReactiveFormsModule],
      declarations: [StudentListComponent, StudentFormComponent],
      providers: [StudentService]
    }).compileComponents();

    fixture = TestBed.createComponent(StudentListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('soll neuen Studenten zur Liste hinzufügen', () => {
    const initialLength = component.students.length;

    component.students.push({
      id: 999,
      name: 'Ada Lovelace',
      email: 'ada@tbz.ch'
    });
    fixture.detectChanges();

    expect(component.students.length).toBe(initialLength + 1);
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Ada Lovelace');
  });
});
