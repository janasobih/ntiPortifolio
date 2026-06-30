import { ChangeDetectorRef, Component } from '@angular/core';
import { AboutService } from '../../core/service/about-service';
import { IAbout } from '../../core/model/about.model';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  constructor(
    private aboutService: AboutService,
    private cdr: ChangeDetectorRef,
  ) {}
  about: IAbout[] = [];

  ngOnInit(): void {
    this.aboutService.getAbout().subscribe((data) => {
      this.about = data;
      this.cdr.detectChanges();
    });
  }
}
