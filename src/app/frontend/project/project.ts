import { ChangeDetectorRef, Component } from '@angular/core';
import { ProjectService } from '../../core/service/project-service';
import { IProject } from '../../core/model/project.model';

@Component({
  selector: 'app-project',
  imports: [],
  templateUrl: './project.html',
  styleUrl: './project.css',
})
export class Project {
  constructor(
    private projectService: ProjectService,
    private cdr: ChangeDetectorRef,
  ) {}
  projects: IProject[] = [];

  ngOnInit(): void {
    this.projectService.getProject().subscribe((data) => {
      this.projects = data;
      this.cdr.detectChanges();
    });
  }
}
