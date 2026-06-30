import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { SkillsService } from '../../core/service/skills-service';

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills implements OnInit {
  skills: any[] = [];

  constructor(
    private skillsService: SkillsService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.skillsService.getSkills().subscribe((data: any) => {
      this.skills = data;
      this.cdr.detectChanges();
    });
  }
}
